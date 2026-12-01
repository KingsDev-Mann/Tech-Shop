<?php
declare(strict_types=1);

// PHP 8.2 entrypoint for WAMP/shared PHP hosting.
// GitHub Pages will continue to use index.html because it cannot execute PHP.
$kingsmanRuntime = 'php-8.2';
header('X-Kingsman-Runtime: ' . $kingsmanRuntime);
require __DIR__ . DIRECTORY_SEPARATOR . 'index.html';
