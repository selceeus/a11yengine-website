<?php
/**
 * Dynamic render callback for the Beta Landing Page Hero block.
 *
 * @var array $attributes Block attributes.
 */

$eyebrow = isset($attributes['eyebrow']) ? $attributes['eyebrow'] : '';
$headline = isset($attributes['headline']) ? $attributes['headline'] : '';
$description = isset($attributes['description']) ? $attributes['description'] : '';
$asset_url = get_theme_file_uri('/resources/images/beta-landing/');
?>
<section <?php echo get_block_wrapper_attributes(['class' => 'alignfull a11y-beta-hero']); ?>>
    <div class="a11y-beta-hero__inner">
        <div class="a11y-beta-hero__copy">
            <?php if ($headline) : ?>
                <h1><?php echo esc_html($headline); ?></h1>
            <?php endif; ?>
            <?php if ($description) : ?>
                <p><?php echo esc_html($description); ?></p>
            <?php endif; ?>
            <?php if ($eyebrow) : ?>
                <p class="a11y-beta-hero__eyebrow"><?php echo esc_html($eyebrow); ?></p>
            <?php endif; ?>
        </div>
        <div class="a11y-beta-hero__art" aria-hidden="true">
            <img class="a11y-beta-gear a11y-beta-gear--one" src="<?php echo esc_url($asset_url . 'hero-small-gear.svg'); ?>" alt="" fetchpriority="high">
            <img class="a11y-beta-gear a11y-beta-gear--two" src="<?php echo esc_url($asset_url . 'hero-gear.svg'); ?>" alt="" fetchpriority="high">
            <img class="a11y-beta-gear a11y-beta-gear--three" src="<?php echo esc_url($asset_url . 'hero-gear-accent.svg'); ?>" alt="" fetchpriority="high">
            <img class="a11y-beta-gear a11y-beta-gear--four" src="<?php echo esc_url($asset_url . 'hero-gear-small.svg'); ?>" alt="" fetchpriority="high">
            <img class="a11y-beta-gear a11y-beta-gear--five" src="<?php echo esc_url($asset_url . 'hero-gear-dot.svg'); ?>" alt="" fetchpriority="high">
        </div>
    </div>
</section>
