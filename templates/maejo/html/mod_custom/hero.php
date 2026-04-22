<?php
/**
 * @package     Joomla.Site
 * @subpackage  tpl_maejo
 * @copyright   Copyright (C) 2024-2026 Maejo University
 * @license     GNU General Public License version 2 or later
 * 
 * Hero Banner Module Override - Custom Module
 * Position: hero-banner
 * 
 * Displays:
 * - Label (small text above title)
 * - Title (main text + highlighted text)
 * - Subtitle (description)
 * - Primary CTA button
 * - Secondary CTA button (optional)
 * - Feature image (right column on desktop)
 * - 4 stat cards below image
 * 
 * Layout: 2-column on desktop (7/12 text, 5/12 image), stacked on mobile
 */

defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\HTML\HTMLHelper;
use Joomla\CMS\Router\Route;

// Get module params
$heroLabel = $module->params->get('hero_label', '');
$heroTitleMain = $module->params->get('hero_title_main', 'Welcome to Maejo University');
$heroTitleHighlight = $module->params->get('hero_title_highlight', 'Agricultural University');
$heroSubtitle = $module->params->get('hero_subtitle', 'Leading innovation in agricultural education and research');

// CTA Primary
$heroCtaPrimaryText = $module->params->get('hero_cta_primary_text', 'Learn More');
$heroCtaPrimaryLink = $module->params->get('hero_cta_primary_link', '#');

// CTA Secondary
$heroCtaSecondaryText = $module->params->get('hero_cta_secondary_text', '');
$heroCtaSecondaryLink = $module->params->get('hero_cta_secondary_link', '#');

// Image
$heroFeatureImage = $module->params->get('hero_feature_image', '');

// Stats
$statYears = $module->params->get('stat_years', '87');
$statStudents = $module->params->get('stat_students', '18.5K+');
$statPrograms = $module->params->get('stat_programs', '96');
$statProjects = $module->params->get('stat_projects', '785+');

// Language strings
$lang = Factory::getLanguage();

?>
<section class="hero-banner relative min-h-[85vh] md:min-h-screen bg-gradient-to-br from-primary via-primary to-primary/80 py-12 lg:py-20 flex items-center overflow-hidden">
    
    <!-- Decorative background elements -->
    <div class="absolute inset-0 opacity-10 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-96 h-96 bg-accent rounded-full"></div>
        <div class="absolute -bottom-32 -left-32 w-64 h-64 bg-accent rounded-full"></div>
    </div>
    
    <!-- Content -->
    <div class="container mx-auto px-4 relative z-10 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
            
            <!-- Left Column: Text Content (1-7/12 on desktop) -->
            <div class="lg:col-span-7 text-white">
                
                <!-- Label -->
                <?php if (!empty($heroLabel)): ?>
                    <div class="inline-block">
                        <p class="text-accent font-bold text-xs md:text-sm uppercase tracking-wider">
                            <?php echo htmlspecialchars($heroLabel, ENT_QUOTES, 'UTF-8'); ?>
                        </p>
                    </div>
                <?php endif; ?>
                
                <!-- Main Title -->
                <h1 class="mt-4 md:mt-6 text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                    <span class="block">
                        <?php echo htmlspecialchars($heroTitleMain, ENT_QUOTES, 'UTF-8'); ?>
                    </span>
                    <?php if (!empty($heroTitleHighlight)): ?>
                        <span class="block text-accent">
                            <?php echo htmlspecialchars($heroTitleHighlight, ENT_QUOTES, 'UTF-8'); ?>
                        </span>
                    <?php endif; ?>
                </h1>
                
                <!-- Subtitle -->
                <?php if (!empty($heroSubtitle)): ?>
                    <p class="mt-4 md:mt-6 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
                        <?php echo htmlspecialchars($heroSubtitle, ENT_QUOTES, 'UTF-8'); ?>
                    </p>
                <?php endif; ?>
                
                <!-- CTA Buttons -->
                <div class="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10">
                    
                    <!-- Primary CTA -->
                    <?php if (!empty($heroCtaPrimaryText)): ?>
                        <a href="<?php echo htmlspecialchars($heroCtaPrimaryLink, ENT_QUOTES, 'UTF-8'); ?>" 
                           class="inline-flex items-center justify-center px-6 md:px-8 h-12 md:h-14 bg-accent text-primary font-bold rounded-xl hover:bg-accent/90 active:scale-95 transition-all shadow-lg hover:shadow-xl group">
                            <?php echo htmlspecialchars($heroCtaPrimaryText, ENT_QUOTES, 'UTF-8'); ?>
                            <svg class="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </a>
                    <?php endif; ?>
                    
                    <!-- Secondary CTA -->
                    <?php if (!empty($heroCtaSecondaryText)): ?>
                        <a href="<?php echo htmlspecialchars($heroCtaSecondaryLink, ENT_QUOTES, 'UTF-8'); ?>" 
                           class="inline-flex items-center justify-center px-6 md:px-8 h-12 md:h-14 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 active:scale-95 transition-all border-2 border-white/30 hover:border-white/50">
                            <?php echo htmlspecialchars($heroCtaSecondaryText, ENT_QUOTES, 'UTF-8'); ?>
                        </a>
                    <?php endif; ?>
                    
                </div>
                
            </div>
            
            <!-- Right Column: Image & Stats (5/12 on desktop) -->
            <div class="lg:col-span-5 mt-8 lg:mt-0">
                
                <!-- Feature Image -->
                <?php if (!empty($heroFeatureImage)): ?>
                    <div class="relative mb-6 rounded-2xl overflow-hidden shadow-2xl">
                        <img src="<?php echo htmlspecialchars($heroFeatureImage, ENT_QUOTES, 'UTF-8'); ?>" 
                             alt="<?php echo htmlspecialchars($heroTitleMain, ENT_QUOTES, 'UTF-8'); ?>"
                             class="w-full h-64 md:h-72 lg:h-80 object-cover responsive-img"
                             loading="lazy" />
                        <div class="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                    </div>
                <?php endif; ?>
                
                <!-- Stats Grid (2x2) -->
                <div class="grid grid-cols-2 gap-3 md:gap-4">
                    
                    <!-- Stat: Years -->
                    <div class="stat-card bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-5 text-white hover:bg-white/15 transition-all">
                        <p class="text-white/70 text-xs md:text-sm font-medium">
                            <?php echo JText::_('TPL_HERO_YEARS'); ?>
                        </p>
                        <p class="text-2xl md:text-3xl font-black text-accent mt-2">
                            <?php echo htmlspecialchars($statYears, ENT_QUOTES, 'UTF-8'); ?>
                        </p>
                    </div>
                    
                    <!-- Stat: Students -->
                    <div class="stat-card bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-5 text-white hover:bg-white/15 transition-all">
                        <p class="text-white/70 text-xs md:text-sm font-medium">
                            <?php echo JText::_('TPL_HERO_STUDENTS'); ?>
                        </p>
                        <p class="text-2xl md:text-3xl font-black text-accent mt-2">
                            <?php echo htmlspecialchars($statStudents, ENT_QUOTES, 'UTF-8'); ?>
                        </p>
                    </div>
                    
                    <!-- Stat: Programs -->
                    <div class="stat-card bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-5 text-white hover:bg-white/15 transition-all">
                        <p class="text-white/70 text-xs md:text-sm font-medium">
                            <?php echo JText::_('TPL_HERO_PROGRAMS'); ?>
                        </p>
                        <p class="text-2xl md:text-3xl font-black text-accent mt-2">
                            <?php echo htmlspecialchars($statPrograms, ENT_QUOTES, 'UTF-8'); ?>
                        </p>
                    </div>
                    
                    <!-- Stat: Projects -->
                    <div class="stat-card bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 md:p-5 text-white hover:bg-white/15 transition-all">
                        <p class="text-white/70 text-xs md:text-sm font-medium">
                            <?php echo JText::_('TPL_HERO_PROJECTS'); ?>
                        </p>
                        <p class="text-2xl md:text-3xl font-black text-accent mt-2">
                            <?php echo htmlspecialchars($statProjects, ENT_QUOTES, 'UTF-8'); ?>
                        </p>
                    </div>
                    
                </div>
                
            </div>
            
        </div>
    </div>
    
</section>
