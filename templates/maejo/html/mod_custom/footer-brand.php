<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Footer Brand Module Override - Custom Module
 * Position: footer-brand
 * 
 * Displays:
 * - Logo/brand mark (text "M")
 * - Brand name
 * - Brand tagline
 * - Short description
 * - Social media links (5 platforms)
 * 
 * Responsive: Stacked on mobile, 20% width on desktop
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\HTML\HTMLHelper;
use Joomla\CMS\Router\Route;

// Get module params
$brandName = $module->params->get('brand_name', 'Maejo University');
$brandTagline = $module->params->get('brand_tagline', 'Leading in Agricultural Education & Research');
$brandDescription = $module->params->get('brand_description', '');

// Social Links
$socialFacebook = $module->params->get('social_facebook', '');
$socialTwitter = $module->params->get('social_twitter', '');
$socialInstagram = $module->params->get('social_instagram', '');
$socialLinkedin = $module->params->get('social_linkedin', '');
$socialYoutube = $module->params->get('social_youtube', '');

?>
<div class="footer-brand-module">
    
    <!-- Logo -->
    <a href="<?php echo Route::_('index.php'); ?>" class="inline-flex items-center justify-center w-12 h-12 bg-accent text-primary rounded-xl font-black text-2xl hover:bg-accent/90 transition-colors" title="<?php echo htmlspecialchars($brandName, ENT_QUOTES, 'UTF-8'); ?>">
        <span>M</span>
    </a>
    
    <!-- Brand Name -->
    <h3 class="mt-4 text-lg md:text-xl font-black text-white">
        <?php echo htmlspecialchars($brandName, ENT_QUOTES, 'UTF-8'); ?>
    </h3>
    
    <!-- Brand Tagline -->
    <p class="text-sm text-accent font-semibold mt-1">
        <?php echo htmlspecialchars($brandTagline, ENT_QUOTES, 'UTF-8'); ?>
    </p>
    
    <!-- Description -->
    <?php if (!empty($brandDescription)): ?>
        <p class="text-sm text-white/70 mt-3 leading-relaxed">
            <?php echo htmlspecialchars($brandDescription, ENT_QUOTES, 'UTF-8'); ?>
        </p>
    <?php endif; ?>
    
    <!-- Social Links -->
    <?php 
    $hasAnyLink = !empty($socialFacebook) || !empty($socialTwitter) || !empty($socialInstagram) || 
                  !empty($socialLinkedin) || !empty($socialYoutube);
    
    if ($hasAnyLink):
    ?>
        <div class="flex gap-3 mt-6">
            
            <!-- Facebook -->
            <?php if (!empty($socialFacebook)): ?>
                <a href="<?php echo htmlspecialchars($socialFacebook, ENT_QUOTES, 'UTF-8'); ?>" 
                   class="social-icon flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-accent text-white hover:text-primary rounded-full transition-all hover:shadow-lg transform hover:scale-110"
                   title="Facebook"
                   rel="noopener noreferrer"
                   target="_blank"
                   aria-label="Follow us on Facebook">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                </a>
            <?php endif; ?>
            
            <!-- Twitter -->
            <?php if (!empty($socialTwitter)): ?>
                <a href="<?php echo htmlspecialchars($socialTwitter, ENT_QUOTES, 'UTF-8'); ?>" 
                   class="social-icon flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-accent text-white hover:text-primary rounded-full transition-all hover:shadow-lg transform hover:scale-110"
                   title="Twitter"
                   rel="noopener noreferrer"
                   target="_blank"
                   aria-label="Follow us on Twitter">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                </a>
            <?php endif; ?>
            
            <!-- Instagram -->
            <?php if (!empty($socialInstagram)): ?>
                <a href="<?php echo htmlspecialchars($socialInstagram, ENT_QUOTES, 'UTF-8'); ?>" 
                   class="social-icon flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-accent text-white hover:text-primary rounded-full transition-all hover:shadow-lg transform hover:scale-110"
                   title="Instagram"
                   rel="noopener noreferrer"
                   target="_blank"
                   aria-label="Follow us on Instagram">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2"/>
                        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37Z" fill="none" stroke="currentColor" stroke-width="2"/>
                        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
                    </svg>
                </a>
            <?php endif; ?>
            
            <!-- LinkedIn -->
            <?php if (!empty($socialLinkedin)): ?>
                <a href="<?php echo htmlspecialchars($socialLinkedin, ENT_QUOTES, 'UTF-8'); ?>" 
                   class="social-icon flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-accent text-white hover:text-primary rounded-full transition-all hover:shadow-lg transform hover:scale-110"
                   title="LinkedIn"
                   rel="noopener noreferrer"
                   target="_blank"
                   aria-label="Connect with us on LinkedIn">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                </a>
            <?php endif; ?>
            
            <!-- YouTube -->
            <?php if (!empty($socialYoutube)): ?>
                <a href="<?php echo htmlspecialchars($socialYoutube, ENT_QUOTES, 'UTF-8'); ?>" 
                   class="social-icon flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-accent text-white hover:text-primary rounded-full transition-all hover:shadow-lg transform hover:scale-110"
                   title="YouTube"
                   rel="noopener noreferrer"
                   target="_blank"
                   aria-label="Subscribe to our YouTube channel">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                </a>
            <?php endif; ?>
            
        </div>
    <?php endif; ?>
    
</div>
