<?php
chdir($argv[1]); require 'vendor/autoload.php'; $app = require 'bootstrap/app.php'; $app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
echo json_encode((new App\Services\Desktop\Printers)->look(), JSON_PRETTY_PRINT), PHP_EOL;
