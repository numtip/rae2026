<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Content Layout Component
 * Renders all main content sections with 7 module positions:
 * - hero-banner
 * - featured-services
 * - featured-news
 * - mission-statement
 * - featured-research
 * - kpi-dashboard
 * - featured-events
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;

$doc = Factory::getApplication()->getDocument();

?>
<main id="main-content" role="main" class="flex-grow">
    
    <!-- Hero Banner Section -->
    <section id="hero-section" class="hero-section bg-gradient-to-br from-primary to-primary/80">
        <jdoc:include type="modules" name="hero-banner" style="raw" />
    </section>
    
    <!-- Featured Services Section -->
    <section id="services-section" class="services-section py-14 lg:py-20 bg-white">
        <div class="container mx-auto px-4">
            <h2 class="sr-only">Featured Services</h2>
            <jdoc:include type="modules" name="featured-services" style="raw" />
        </div>
    </section>
    
    <!-- Featured News Section -->
    <section id="news-section" class="news-section py-14 lg:py-20 bg-gray-50">
        <div class="container mx-auto px-4">
            <h2 class="sr-only">Featured News and Announcements</h2>
            <jdoc:include type="modules" name="featured-news" style="raw" />
        </div>
    </section>
    
    <!-- Mission Statement Section -->
    <section id="mission-section" class="mission-section py-14 lg:py-20 bg-white">
        <div class="container mx-auto px-4">
            <h2 class="sr-only">Our Mission and Vision</h2>
            <jdoc:include type="modules" name="mission-statement" style="raw" />
        </div>
    </section>
    
    <!-- Featured Research Section -->
    <section id="research-section" class="research-section py-14 lg:py-20 bg-gray-50">
        <div class="container mx-auto px-4">
            <h2 class="sr-only">Featured Research Projects</h2>
            <jdoc:include type="modules" name="featured-research" style="raw" />
        </div>
    </section>
    
    <!-- KPI Dashboard Section -->
    <section id="kpi-section" class="kpi-section">
        <h2 class="sr-only">Key Performance Indicators</h2>
        <jdoc:include type="modules" name="kpi-dashboard" style="raw" />
    </section>
    
    <!-- Featured Events Section -->
    <section id="events-section" class="events-section py-14 lg:py-20 bg-gray-50">
        <div class="container mx-auto px-4">
            <h2 class="sr-only">Upcoming Events</h2>
            <jdoc:include type="modules" name="featured-events" style="raw" />
        </div>
    </section>
    
</main>
