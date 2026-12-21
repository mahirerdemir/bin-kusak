# Başlarken (Windows)

1. Bu klasörü örneğin `C:\Projeler\bin-kusak` içine çıkarın.
2. Node.js LTS kurun: https://nodejs.org (testler ve derleme için).
3. İsteğe bağlı ama önerilir: Git for Windows, https://git-scm.com/downloads/win
4. PowerShell açın ve Claude Code'u kurun:
       irm https://claude.ai/install.ps1 | iex
5. Yeni bir PowerShell penceresi açın, proje klasörüne gidin ve başlatın:
       cd C:\Projeler\bin-kusak
       claude
   İlk açılışta tarayıcıda Claude hesabınızla giriş yaparsınız.
6. İlk mesaj önerisi:
       CLAUDE.md ve docs klasörünü oku, npm test çalıştır, sonra bana durumu özetle.

Oyunu açmak için: `node build.mjs`, ardından `dist\index.html` dosyasına çift tıklayın.

