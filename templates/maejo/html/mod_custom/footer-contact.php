<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Footer Contact Module Override - Custom Module
 * Position: footer-contact
 * 
 * Displays:
 * - Address with location icon
 * - Phone number with phone icon
 * - Email address with mail icon
 * - Opening hours (optional)
 * 
 * Responsive: Stacked on mobile, 20% width on desktop
 * Bilingual-safe: Uses language strings for labels
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\HTML\HTMLHelper;

// Get module params
$address = $module->params->get('contact_address', '');
$phone = $module->params->get('contact_phone', '');
$email = $module->params->get('contact_email', '');
$openingHours = $module->params->get('contact_opening_hours', '');

?>
<div class="footer-contact-module">
    
    <h4 class="text-sm font-black text-white uppercase tracking-wider mb-4">
        <?php echo JText::_('TPL_FOOTER_CONTACT'); ?>
    </h4>
    
    <!-- Contact Items -->
    <div class="space-y-4">
        
        <!-- Address -->
        <?php if (!empty($address)): ?>
            <div class="contact-item flex gap-3">
                <!-- Location Icon -->
                <div class="flex-shrink-0">
                    <svg class="w-5 h-5 text-accent mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                </div>
                <!-- Address Text -->
                <div class="flex-grow">
                    <p class="text-white/60 text-xs uppercase tracking-wider font-medium">
                        <?php echo JText::_('TPL_CONTACT_ADDRESS'); ?>
                    </p>
                    <p class="text-white text-sm mt-1 leading-relaxed">
                        <?php echo nl2br(htmlspecialchars($address, ENT_QUOTES, 'UTF-8')); ?>
                    </p>
                </div>
            </div>
        <?php endif; ?>
        
        <!-- Phone -->
        <?php if (!empty($phone)): ?>
            <div class="contact-item flex gap-3">
                <!-- Phone Icon -->
                <div class="flex-shrink-0">
                    <svg class="w-5 h-5 text-accent mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 00.948-.684l1.498-4.493a1 1 0 011.502-.684l1.498 4.493a1 1 0 00.948.684H17a2 2 0 012 2v2.5a2.5 2.5 0 01-5 0v-3a1.5 1.5 0 00-3 0v3a2.5 2.5 0 01-5 0V5z"/>
                    </svg>
                </div>
                <!-- Phone Text -->
                <div class="flex-grow">
                    <p class="text-white/60 text-xs uppercase tracking-wider font-medium">
                        <?php echo JText::_('TPL_CONTACT_PHONE'); ?>
                    </p>
                    <a href="tel:<?php echo str_replace(' ', '', htmlspecialchars($phone, ENT_QUOTES, 'UTF-8')); ?>" 
                       class="text-white text-sm mt-1 hover:text-accent transition-colors font-medium">
                        <?php echo htmlspecialchars($phone, ENT_QUOTES, 'UTF-8'); ?>
                    </a>
                </div>
            </div>
        <?php endif; ?>
        
        <!-- Email -->
        <?php if (!empty($email)): ?>
            <div class="contact-item flex gap-3">
                <!-- Email Icon -->
                <div class="flex-shrink-0">
                    <svg class="w-5 h-5 text-accent mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                </div>
                <!-- Email Text -->
                <div class="flex-grow">
                    <p class="text-white/60 text-xs uppercase tracking-wider font-medium">
                        <?php echo JText::_('TPL_CONTACT_EMAIL'); ?>
                    </p>
                    <a href="mailto:<?php echo htmlspecialchars($email, ENT_QUOTES, 'UTF-8'); ?>" 
                       class="text-white text-sm mt-1 hover:text-accent transition-colors font-medium break-all">
                        <?php echo htmlspecialchars($email, ENT_QUOTES, 'UTF-8'); ?>
                    </a>
                </div>
            </div>
        <?php endif; ?>
        
        <!-- Opening Hours -->
        <?php if (!empty($openingHours)): ?>
            <div class="contact-item flex gap-3 pt-2">
                <!-- Clock Icon -->
                <div class="flex-shrink-0">
                    <svg class="w-5 h-5 text-accent mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                </div>
                <!-- Hours Text -->
                <div class="flex-grow">
                    <p class="text-white/60 text-xs uppercase tracking-wider font-medium">
                        <?php echo JText::_('TPL_CONTACT_HOURS'); ?>
                    </p>
                    <p class="text-white text-sm mt-1 leading-relaxed">
                        <?php echo nl2br(htmlspecialchars($openingHours, ENT_QUOTES, 'UTF-8')); ?>
                    </p>
                </div>
            </div>
        <?php endif; ?>
        
    </div>
    
</div>
