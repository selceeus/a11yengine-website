<?php
/**
 * Dynamic render callback for the Logo Grid block.
 *
 * @var array $attributes Block attributes.
 */

$headline = isset($attributes['headline']) && is_string($attributes['headline']) ? trim($attributes['headline']) : '';
$description = isset($attributes['description']) && is_string($attributes['description']) ? trim($attributes['description']) : '';
$heading_level = isset($attributes['headingLevel']) ? (int) $attributes['headingLevel'] : 2;
$heading_tag = 'h' . (in_array($heading_level, [2, 3, 4, 5, 6], true) ? $heading_level : 2);
$logos = isset($attributes['logos']) && is_array($attributes['logos']) ? $attributes['logos'] : [];
$complete_logos = [];

foreach ($logos as $logo) {
    if (! is_array($logo) || ! isset($logo['imageUrl'], $logo['imageAlt']) || ! is_string($logo['imageUrl']) || ! is_string($logo['imageAlt'])) {
        continue;
    }

    $url = esc_url($logo['imageUrl']);
    $alt = trim(wp_strip_all_tags($logo['imageAlt']));

    if ('' !== $url && '' !== $alt) {
        $complete_logos[] = ['url' => $url, 'alt' => $alt];
    }
}

$heading_id = $headline !== '' ? wp_unique_id('a11y-logo-grid-heading-') : '';
$wrapper_attributes = ['class' => 'a11y-logo-grid'];
if ($heading_id !== '') {
    $wrapper_attributes['aria-labelledby'] = $heading_id;
}
?>
<?php if ('' !== $headline || '' !== $description || $complete_logos) : ?>
    <<?php echo '' !== $headline ? 'section' : 'div'; ?> <?php echo get_block_wrapper_attributes($wrapper_attributes); ?>>
        <div class="a11y-logo-grid__inner">
            <?php if ('' !== $headline) : ?>
                <<?php echo $heading_tag; ?> class="a11y-logo-grid__headline" id="<?php echo esc_attr($heading_id); ?>"><?php echo esc_html($headline); ?></<?php echo $heading_tag; ?>>
            <?php endif; ?>
            <?php if ('' !== $description) : ?>
                <p class="a11y-logo-grid__description"><?php echo esc_html($description); ?></p>
            <?php endif; ?>
            <?php if ($complete_logos) : ?>
                <ul class="a11y-logo-grid__logos" role="list">
                    <?php foreach ($complete_logos as $logo) : ?>
                        <li class="a11y-logo-grid__logo">
                            <img src="<?php echo $logo['url']; ?>" alt="<?php echo esc_attr($logo['alt']); ?>" loading="lazy" decoding="async">
                        </li>
                    <?php endforeach; ?>
                </ul>
            <?php endif; ?>
        </div>
    </<?php echo '' !== $headline ? 'section' : 'div'; ?>>
<?php endif; ?>
