<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\HTML\HTMLHelper;
use Joomla\CMS\Uri\Uri;

$doc = Factory::getApplication()->getDocument();

?>
<!DOCTYPE html>
<html lang="<?php echo $doc->language; ?>" dir="<?php echo $doc->direction; ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $this->title; ?></title>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-50">
    <div class="min-h-screen flex items-center justify-center px-4">
        <div class="max-w-md w-full text-center">
            <!-- Logo -->
            <div class="mb-8">
                <a href="<?php echo Uri::base(); ?>" class="text-5xl font-black text-primary">
                    M
                </a>
            </div>
            
            <!-- Message -->
            <h1 class="text-3xl font-bold text-gray-900 mb-4">
                <?php echo htmlspecialchars($this->title, ENT_QUOTES, 'UTF-8'); ?>
            </h1>
            
            <p class="text-gray-600 mb-6">
                <?php echo htmlspecialchars($this->message, ENT_QUOTES, 'UTF-8'); ?>
            </p>
            
            <!-- Status Information -->
            <?php if ($this->logoutlink): ?>
                <div class="mb-8">
                    <a href="<?php echo $this->logoutlink; ?>" class="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
                        <?php echo $this->logout; ?>
                    </a>
                </div>
            <?php endif; ?>
            
            <!-- Footer -->
            <p class="text-sm text-gray-500 mt-8">
                Maejo University
            </p>
        </div>
    </div>
</body>
</html>
