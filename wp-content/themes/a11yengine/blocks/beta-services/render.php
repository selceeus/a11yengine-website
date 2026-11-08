<?php
/**
 * Dynamic render callback for the Beta Landing Page Services block.
 *
 * @var array $attributes Block attributes.
 */

$headline = isset($attributes['headline']) ? $attributes['headline'] : '';
$description = isset($attributes['description']) ? $attributes['description'] : '';
$benefits = isset($attributes['benefits']) && is_array($attributes['benefits']) ? $attributes['benefits'] : [];
$button_text = isset($attributes['buttonText']) ? $attributes['buttonText'] : '';
$button_url = isset($attributes['buttonUrl']) ? $attributes['buttonUrl'] : '';
?>
<section <?php echo get_block_wrapper_attributes(['class' => 'alignfull a11y-beta-services a11y-beta-accent']); ?>>
    <div class="a11y-beta-services__inner">
        <header class="a11y-beta-services__heading">
            <?php if ($headline) : ?>
                <h2><?php echo esc_html($headline); ?></h2>
            <?php endif; ?>
            <?php if ($description) : ?>
                <p><?php echo esc_html($description); ?></p>
            <?php endif; ?>
        </header>
        <?php if ($benefits) : ?>
            <ul class="a11y-beta-services__benefits" role="list">
                <?php foreach ($benefits as $benefit) : ?>
                    <?php if (is_string($benefit) && '' !== trim($benefit)) : ?>
                        <li><?php echo esc_html($benefit); ?></li>
                    <?php endif; ?>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>
        <?php if ($button_text && $button_url) : ?>
            <a class="a11y-beta-button" href="<?php echo esc_url($button_url); ?>"><?php echo esc_html($button_text); ?></a>
        <?php endif; ?>
    </div>
</section>
