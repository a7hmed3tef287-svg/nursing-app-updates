import zipfile,struct,hashlib,os,sys,datetime
from cryptography.hazmat.primitives.asymmetric import rsa,padding
from cryptography.hazmat.primitives import hashes,serialization
from cryptography import x509
from cryptography.x509.oid import NameOID
src,root,out=sys.argv[1:4]
# build zip
zi=zipfile.ZipFile(src)
meth={i.filename:i.compress_type for i in zi.infolist() if not i.filename.startswith('META-INF')}
names=[]
for dp,dn,fn in os.walk(root):
    for f in fn:
        r=os.path.relpath(os.path.join(dp,f),root)
        if not r.startswith('META-INF'): names.append(r)
order=[n for n in meth if n in names]+sorted(n for n in names if n not in meth)
ents=[];buf=bytearray()
def dosdt(): return (0,0x21)
import zlib
for n in order:
    data=open(os.path.join(root,n),'rb').read()
    stored=meth.get(n,zipfile.ZIP_DEFLATED)==zipfile.ZIP_STORED or n.endswith('.webp') or n=='resources.arsc'
    if stored: comp=data;m=0
    else:
        c=zlib.compressobj(9,zlib.DEFLATED,-15);comp=c.compress(data)+c.flush();m=8
    nb=n.encode();off=len(buf)
    extra=b''
    if m==0:
        pad=(4-((off+30+len(nb))%4))%4
        if n.endswith('.so'): pass
        extra=b'\0'*pad
    crc=zlib.crc32(data)&0xffffffff
    buf+=struct.pack('<IHHHHHIIIHH',0x04034b50,20,0x0800,m,0,0x21,crc,len(comp),len(data),len(nb),len(extra))+nb+extra+comp
    ents.append((nb,m,crc,len(comp),len(data),off,len(extra)))
cd=bytearray()
for nb,m,crc,cs,us,off,ex in ents:
    cd+=struct.pack('<IHHHHHHIIIHHHHHII',0x02014b50,20,20,0x0800,m,0,0x21,crc,cs,us,len(nb),0,0,0,0,0,off)+nb
cdoff=len(buf)
def eocd(cdo): return struct.pack('<IHHHHIIH',0x06054b50,0,0,len(ents),len(ents),len(cd),cdo,0)
# keys
if os.path.exists('key.pem'):
    key=serialization.load_pem_private_key(open('key.pem','rb').read(),None)
    cert=x509.load_pem_x509_certificate(open('cert.pem','rb').read())
else:
    key=rsa.generate_private_key(65537,2048)
    nm=x509.Name([x509.NameAttribute(NameOID.COMMON_NAME,'Nursing Study App')])
    cert=(x509.CertificateBuilder().subject_name(nm).issuer_name(nm).public_key(key.public_key()).serial_number(x509.random_serial_number())
      .not_valid_before(datetime.datetime(2026,1,1)).not_valid_after(datetime.datetime(2056,1,1)).sign(key,hashes.SHA256()))
    open('key.pem','wb').write(key.private_bytes(serialization.Encoding.PEM,serialization.PrivateFormat.PKCS8,serialization.NoEncryption()))
    open('cert.pem','wb').write(cert.public_bytes(serialization.Encoding.PEM))
certder=cert.public_bytes(serialization.Encoding.DER)
pub=key.public_key().public_bytes(serialization.Encoding.DER,serialization.PublicFormat.SubjectPublicKeyInfo)
def chunks(b):
    for i in range(0,len(b),1<<20): yield b[i:i+(1<<20)]
def topdigest(sec1,sec3,sec4):
    ds=[]
    for part in (sec1,sec3,sec4):
        for c in chunks(bytes(part)): ds.append(hashlib.sha256(b'\xa5'+struct.pack('<I',len(c))+c).digest())
    return hashlib.sha256(b'\x5a'+struct.pack('<I',len(ds))+b''.join(ds)).digest()
dig=topdigest(buf,cd,eocd(cdoff))
def lp(b): return struct.pack('<I',len(b))+b
digests=lp(struct.pack('<I',0x0103)+lp(dig)) 
signed=lp(digests)+lp(lp(certder))+lp(b'')
sig=key.sign(signed,padding.PKCS1v15(),hashes.SHA256())
signer=lp(signed)+lp(lp(struct.pack('<I',0x0103)+lp(sig)))+lp(pub)
v2=lp(lp(signer))
pair=struct.pack('<QI',len(v2)+4,0x7109871a)+v2
block=struct.pack('<Q',len(pair)+24)+pair+struct.pack('<Q',len(pair)+24)+b'APK Sig Block 42'
final=bytes(buf)+block+bytes(cd)+eocd(cdoff+len(block))
open(out,'wb').write(final)
print(len(final))
