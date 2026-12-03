import sys,struct,hashlib
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes,serialization
from cryptography import x509
d=open(sys.argv[1],'rb').read()
e=d.rfind(b'PK\x05\x06');cdsize,cdoff=struct.unpack('<II',d[e+12:e+20])
assert d[cdoff-16:cdoff]==b'APK Sig Block 42'
bsz=struct.unpack('<Q',d[cdoff-24:cdoff-16])[0];bstart=cdoff-bsz-8
pairs=d[bstart+8:cdoff-24];i=0
while i<len(pairs):
    ln=struct.unpack('<Q',pairs[i:i+8])[0];idv=struct.unpack('<I',pairs[i+8:i+12])[0];val=pairs[i+12:i+8+ln];i+=8+ln
    print('block id',hex(idv))
    if idv==0x7109871a: v2=val
def rd(b,o):
    n=struct.unpack('<I',b[o:o+4])[0];return b[o+4:o+4+n],o+4+n
signers,_=rd(v2,0);signer,_=rd(signers,0)
signed,o=rd(signer,0);sigs,o=rd(signer,o);pub,o=rd(signer,o)
sg,_=rd(sigs,0);algo=struct.unpack('<I',sg[:4])[0];sig,_=rd(sg,4)
key=serialization.load_der_public_key(pub);key.verify(sig,signed,padding.PKCS1v15(),hashes.SHA256());print('signature ok algo',hex(algo))
dg,o=rd(signed,0);ent,_=rd(dg,0);a2=struct.unpack('<I',ent[4:8])[0] if False else None
dd,_=rd(ent[4:],0)
sec1=d[:bstart];sec3=d[cdoff:e];eo=bytearray(d[e:]);eo[16:20]=struct.pack('<I',bstart)
ds=[]
for part in (sec1,sec3,bytes(eo)):
    for k in range(0,len(part),1<<20):
        c=part[k:k+(1<<20)];ds.append(hashlib.sha256(b'\xa5'+struct.pack('<I',len(c))+c).digest())
top=hashlib.sha256(b'\x5a'+struct.pack('<I',len(ds))+b''.join(ds)).digest()
print('digest match',top==dd)
