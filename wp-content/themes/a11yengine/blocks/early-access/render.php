<?php
/**
 * Dynamic render callback for the Early Access Signup block.
 *
 * @var array $attributes Block attributes.
 */

$headline = isset($attributes['headline']) ? $attributes['headline'] : '';
$description = isset($attributes['description']) ? $attributes['description'] : '';
$gravity_form_id = isset($attributes['gravityFormId']) ? (int) $attributes['gravityFormId'] : 0;
?>
<section id="secure-your-spot" <?php echo get_block_wrapper_attributes(['class' => 'alignfull a11y-beta-signup a11y-beta-accent']); ?>>
    <div class="a11y-beta-signup__inner">
        <div class="a11y-beta-signup__copy">
            <?php if ($headline) : ?>
                <h2><?php echo esc_html($headline); ?></h2>
            <?php endif; ?>
            <?php if ($description) : ?>
                <p><?php echo esc_html($description); ?></p>
            <?php endif; ?>
        </div>
        <div class="a11y-beta-signup__form">
            <?php if ($gravity_form_id > 0 && function_exists('gravity_form')) : ?>
                <?php gravity_form($gravity_form_id, false, false, false, null, true); ?>
            <?php elseif (current_user_can('edit_posts')) : ?>
                <p class="a11y-beta-signup__notice"><?php esc_html_e('Set a Gravity Forms ID in this block to display the signup form.', 'a11yengine'); ?></p>
            <?php endif; ?>
        </div>
    </div>
</section>
