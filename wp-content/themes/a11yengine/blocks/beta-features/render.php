<?php
/**
 * Dynamic render callback for the Beta Landing Page Features block.
 *
 * @var array $attributes Block attributes.
 */

$headline = isset($attributes['headline']) ? $attributes['headline'] : '';
$description = isset($attributes['description']) ? $attributes['description'] : '';
$items = isset($attributes['items']) && is_array($attributes['items']) ? $attributes['items'] : [];
$default_icon_url = get_theme_file_uri('/resources/images/beta-landing/feature-icon.svg');
?>
<section <?php echo get_block_wrapper_attributes(['class' => 'a11y-beta-features']); ?>>
    <div class="a11y-beta-features__layout">
        <header class="a11y-beta-features__intro">
            <?php if ($headline) : ?>
                <h2><?php echo esc_html($headline); ?></h2>
            <?php endif; ?>
            <?php if ($description) : ?>
                <p><?php echo esc_html($description); ?></p>
            <?php endif; ?>
        </header>
        <ul class="a11y-beta-features__grid" role="list">
            <?php foreach ($items as $item) : ?>
                <?php
                if (! is_array($item)) {
                    continue;
                }
                $title = isset($item['title']) ? $item['title'] : '';
                $item_description = isset($item['description']) ? $item['description'] : '';
                $image_id = isset($item['imageId']) ? absint($item['imageId']) : 0;
                $image_url = isset($item['imageUrl']) && is_string($item['imageUrl']) ? $item['imageUrl'] : '';
                $image_alt = isset($item['imageAlt']) && is_string($item['imageAlt']) ? $item['imageAlt'] : '';
                if (! $title && ! $item_description) {
                    continue;
                }
                ?>
                <li class="a11y-beta-feature">
                    <?php
                    $image_markup = $image_id
                        ? wp_get_attachment_image(
                            $image_id,
                            'thumbnail',
                            false,
                            [
                                'class' => 'a11y-beta-feature__icon',
                                'alt' => $image_alt,
                                'loading' => 'lazy',
                                'decoding' => 'async',
                            ]
                        )
                        : '';
                    if ($image_markup) :
                        echo $image_markup;
                    elseif ($image_url) :
                        ?>
                        <img class="a11y-beta-feature__icon" src="<?php echo esc_url($image_url); ?>" alt="<?php echo esc_attr($image_alt); ?>" loading="lazy" decoding="async">
                    <?php else : ?>
                        <img class="a11y-beta-feature__icon" src="<?php echo esc_url($default_icon_url); ?>" alt="" width="32" height="36" loading="lazy" decoding="async">
                    <?php endif; ?>
                    <?php if ($title) : ?>
                        <h3><?php echo esc_html($title); ?></h3>
                    <?php endif; ?>
                    <?php if ($item_description) : ?>
                        <p><?php echo esc_html($item_description); ?></p>
                    <?php endif; ?>
                </li>
            <?php endforeach; ?>
        </ul>
    </div>
</section>
