# Connects the app to the real cloud with a made-up key. Reaching the cloud gives "refused"; "offline" means the app could not connect.
import sqlite3,os,sys,time,json
db=os.path.join(os.environ['APPDATA'],'jewelpro','database','database.sqlite') if os.name=='nt' else os.path.expanduser('~/Library/Application Support/jewelpro/database/database.sqlite')
def q(s,*a):
    c=sqlite3.connect(db,timeout=30); r=c.execute(s,a).fetchall(); c.commit(); c.close(); return r
for i in range(60):
    try: q("select count(*) from sync_state"); break
    except Exception: time.sleep(2)
time.sleep(15)
for k,v in {'token':'made-up-key-for-a-test','cloud_url':'https://jewelpro.onrender.com','last_sync_at':'2026-12-27 00:00:00'}.items():
    q("insert or replace into sync_state(key,value) values(?,?)",k,json.dumps(v))
print("waiting for the app to sync by itself")
for i in range(75):
    time.sleep(2); r=q("select value from sync_state where key='last_error'")
    if r: print("RESULT",i*2,"s:",r[0][0]); sys.exit()
print("RESULT nothing happened"); print(q("select key,value from sync_state where key<>'token'"))
