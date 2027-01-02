# Asks the system whether its disk lock is on, with the same commands as the app.
import subprocess,sys,time
win="(New-Object -ComObject Shell.Application).NameSpace($env:SystemDrive + '\\').Self.ExtendedProperty('System.Volume.BitLockerProtection')"
cmd=['powershell.exe','-NoProfile','-NonInteractive','-Command',win] if sys.platform=='win32' else ['/usr/bin/fdesetup','status']
for i in range(2):
    t=time.time(); r=subprocess.run(cmd,capture_output=True,text=True,timeout=60); print('RESULT',repr(r.stdout),repr(r.stderr[:300]),r.returncode,round(time.time()-t,1),'s')
if sys.platform=='win32': print(subprocess.run(['powershell.exe','-NoProfile','-Command','manage-bde -status C:'],capture_output=True,text=True).stdout[:600])
