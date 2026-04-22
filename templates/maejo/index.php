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

// Get document
$doc = Factory::getApplication()->getDocument();
$lang = Factory::getLanguage();

// Add stylesheet and language-specific classes
HTMLHelper::stylesheet('templates/' . $this->template . '/css/template.css', ['version' => 'auto']);
HTMLHelper::script('templates/' . $this->template . '/js/template.js', ['version' => 'auto']);

// Body classes
$bodyClass = 'site';
$bodyClass .= ' lang-' . str_replace('-', '', $lang->getTag());

?>
<!DOCTYPE html>
<html lang="<?php echo $doc->language; ?>" dir="<?php echo $doc->direction; ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Maejo University - Thailand's Premier Agricultural University">
    
    <!-- Joomla Head -->
    <jdoc:include type="head" />
    
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS via CDN (development - replace with compiled version in production) -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#1b4d2b',
                        accent: '#f5b500',
                        'bg-light': '#faf9f7'
                    },
                    fontFamily: {
                        'sans': ['IBM Plex Sans Thai', 'Plus Jakarta Sans', 'sans-serif'],
                        'heading': ['Plus Jakarta Sans', 'IBM Plex Sans Thai', 'sans-serif']
                    }
                }
            }
        }
    </script>
</head>
<body class="<?php echo $bodyClass; ?>">
    <!-- Skip to content link -->
    <a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a>
    
    <!-- Header Section -->
    <header class="bg-white shadow-sm sticky top-0 z-40">
        <div class="container mx-auto px-4">
            <div class="flex items-center justify-between h-16">
                <!-- Logo -->
                <div class="flex-shrink-0">
                    <a href="<?php echo Uri::base(); ?>" class="text-2xl font-black text-primary">
                        M
                    </a>
                </div>
                
                <!-- Navigation -->
                <nav class="flex-grow">
                    <jdoc:include type="modules" name="header-nav" style="raw" />
                </nav>
                
                <!-- Search and Login -->
                <div class="flex items-center gap-3">
                    <jdoc:include type="modules" name="header-search" style="raw" />
                    <jdoc:include type="modules" name="header-login" style="raw" />
                </div>
            </div>
        </div>
    </header>
    
    <!-- Main Content -->
    <main id="main-content" class="flex-grow">
        <!-- Hero Banner -->
        <section id="hero-section">
            <jdoc:include type="modules" name="hero-banner" style="raw" />
        </section>
        
        <!-- Featured Services -->
        <section id="services-section" class="py-14 lg:py-20">
            <div class="container mx-auto px-4">
                <jdoc:include type="modules" name="featured-services" style="raw" />
            </div>
        </section>
        
        <!-- Featured News -->
        <section id="news-section" class="py-14 lg:py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <jdoc:include type="modules" name="featured-news" style="raw" />
            </div>
        </section>
        
        <!-- Mission Statement -->
        <section id="mission-section" class="py-14 lg:py-20">
            <div class="container mx-auto px-4">
                <jdoc:include type="modules" name="mission-statement" style="raw" />
            </div>
        </section>
        
        <!-- Featured Research -->
        <section id="research-section" class="py-14 lg:py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <jdoc:include type="modules" name="featured-research" style="raw" />
            </div>
        </section>
        
        <!-- KPI Dashboard -->
        <section id="kpi-section">
            <jdoc:include type="modules" name="kpi-dashboard" style="raw" />
        </section>
        
        <!-- Featured Events -->
        <section id="events-section" class="py-14 lg:py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <jdoc:include type="modules" name="featured-events" style="raw" />
            </div>
        </section>
    </main>
    
    <!-- Footer Section -->
    <footer class="bg-gray-900 text-white">
        <div class="container mx-auto px-4 py-12">
            <!-- Footer Main Content -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                <!-- Brand -->
                <div>
                    <jdoc:include type="modules" name="footer-brand" style="raw" />
                </div>
                
                <!-- Quick Links -->
                <div>
                    <jdoc:include type="modules" name="footer-links-1" style="raw" />
                </div>
                
                <!-- Services -->
                <div>
                    <jdoc:include type="modules" name="footer-links-2" style="raw" />
                </div>
                
                <!-- Knowledge Hub -->
                <div class="hidden lg:block">
                    <jdoc:include type="modules" name="footer-links-3" style="raw" />
                </div>
                
                <!-- Contact -->
                <div>
                    <jdoc:include type="modules" name="footer-contact" style="raw" />
                </div>
            </div>
            
            <!-- Footer Bottom -->
            <div class="border-t border-gray-700 pt-8">
                <jdoc:include type="modules" name="footer-bottom" style="raw" />
            </div>
        </div>
    </footer>
</body>
</html>
