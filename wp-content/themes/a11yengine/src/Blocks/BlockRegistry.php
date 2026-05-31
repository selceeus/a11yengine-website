<?php

namespace TailPress\Blocks;

class BlockRegistry
{
    public static function register(): void
    {
        add_action('init', function () {
            $blocks_dir = get_template_directory() . '/dist/blocks';

            if (! is_dir($blocks_dir)) {
                return;
            }

            foreach (glob("{$blocks_dir}/*/block.json") as $block_json) {
                register_block_type(dirname($block_json));
            }
        });
    }

    public static function registerCategory(): void
    {
        add_filter('block_categories_all', function (array $categories): array {
            return array_merge(
                [
                    [
                        'slug'  => 'a11yengine',
                        'title' => 'A11y Engine',
                        'icon'  => null,
                    ],
                ],
                $categories
            );
        });
    }
}
