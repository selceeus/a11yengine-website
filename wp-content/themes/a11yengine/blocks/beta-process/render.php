<?php
/**
 * Dynamic render callback for the Beta Landing Page Process block.
 *
 * @var array $attributes Block attributes.
 */

$artwork_id = isset($attributes['artworkId']) ? (int) $attributes['artworkId'] : 0;
$artwork_url = isset($attributes['artworkUrl']) ? $attributes['artworkUrl'] : '';
$artwork_alt = isset($attributes['artworkAlt']) ? $attributes['artworkAlt'] : '';
$headline = isset($attributes['headline']) ? $attributes['headline'] : '';
$description = isset($attributes['description']) ? $attributes['description'] : '';
$steps = isset($attributes['steps']) && is_array($attributes['steps']) ? $attributes['steps'] : [];
$default_artwork = get_theme_file_uri('/resources/images/beta-landing/process-artwork.svg');
?>
<section <?php echo get_block_wrapper_attributes(['class' => 'alignfull a11y-beta-process a11y-beta-accent']); ?>>
    <div class="a11y-beta-process__inner">
        <div class="a11y-beta-process__art">
            <?php if ($artwork_id) : ?>
                <?php echo wp_get_attachment_image($artwork_id, 'full', false, ['alt' => esc_attr($artwork_alt), 'loading' => 'lazy', 'decoding' => 'async']); ?>
            <?php else : ?>
                <img src="<?php echo esc_url($artwork_url ?: $default_artwork); ?>" alt="<?php echo esc_attr($artwork_alt); ?>" loading="lazy" decoding="async">
            <?php endif; ?>
        </div>
        <div class="a11y-beta-process__content">
            <header>
                <?php if ($headline) : ?>
                    <h2><?php echo esc_html($headline); ?></h2>
                <?php endif; ?>
                <?php if ($description) : ?>
                    <p><?php echo esc_html($description); ?></p>
                <?php endif; ?>
            </header>
            <?php if ($steps) : ?>
                <ol class="a11y-beta-process__steps" role="list">
                    <?php foreach ($steps as $index => $step) : ?>
                        <?php
                        if (! is_array($step)) {
                            continue;
                        }
                        $title = isset($step['title']) ? $step['title'] : '';
                        $step_description = isset($step['description']) ? $step['description'] : '';
                        if (! $title && ! $step_description) {
                            continue;
                        }
                        ?>
                        <li>
                            <span class="a11y-beta-process__number"><?php echo esc_html((string) ($index + 1)); ?></span>
                            <div>
                                <?php if ($title) : ?>
                                    <h3><?php echo esc_html($title); ?></h3>
                                <?php endif; ?>
                                <?php if ($step_description) : ?>
                                    <p><?php echo esc_html($step_description); ?></p>
                                <?php endif; ?>
                            </div>
                        </li>
                    <?php endforeach; ?>
                </ol>
            <?php endif; ?>
        </div>
    </div>
</section>
