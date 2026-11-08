<?php
/**
 * Dynamic render callback for the Accessibility Introduction block.
 *
 * @var array $attributes Block attributes.
 */

$image_id = isset($attributes['imageId']) ? (int) $attributes['imageId'] : 0;
$image_url = isset($attributes['imageUrl']) ? $attributes['imageUrl'] : '';
$image_alt = isset($attributes['imageAlt']) ? $attributes['imageAlt'] : '';
$headline = isset($attributes['headline']) ? $attributes['headline'] : '';
$lead = isset($attributes['lead']) ? $attributes['lead'] : '';
$body = isset($attributes['body']) ? $attributes['body'] : '';
$button_text = isset($attributes['buttonText']) ? $attributes['buttonText'] : '';
$button_url = isset($attributes['buttonUrl']) ? $attributes['buttonUrl'] : '';
$default_image = get_theme_file_uri('/resources/images/beta-landing/accessibility-photo.png');
?>
<section <?php echo get_block_wrapper_attributes(['class' => 'alignfull a11y-beta-intro']); ?>>
    <?php if ($image_id) : ?>
        <?php echo wp_get_attachment_image($image_id, 'full', false, ['class' => 'a11y-beta-intro__photo', 'alt' => esc_attr($image_alt)]); ?>
    <?php else : ?>
        <img class="a11y-beta-intro__photo" src="<?php echo esc_url($image_url ?: $default_image); ?>" alt="<?php echo esc_attr($image_alt); ?>" width="1340" height="460" loading="lazy" decoding="async">
    <?php endif; ?>
    <div class="a11y-beta-intro__content">
        <?php if ($headline) : ?>
            <h2><?php echo esc_html($headline); ?></h2>
        <?php endif; ?>
        <div class="a11y-beta-intro__copy">
            <?php if ($lead) : ?>
                <p><?php echo esc_html($lead); ?></p>
            <?php endif; ?>
            <?php if ($body) : ?>
                <p><?php echo esc_html($body); ?></p>
            <?php endif; ?>
            <?php if ($button_text && $button_url) : ?>
                <a class="a11y-beta-button" href="<?php echo esc_url($button_url); ?>"><?php echo esc_html($button_text); ?></a>
            <?php endif; ?>
        </div>
    </div>
</section>
