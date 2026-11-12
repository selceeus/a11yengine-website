<?php

if (is_file(__DIR__.'/vendor/autoload_packages.php')) {
    require_once __DIR__.'/vendor/autoload_packages.php';
}

function tailpress(): TailPress\Framework\Theme
{
    return TailPress\Framework\Theme::instance()
        ->assets(fn($manager) => $manager
            ->withCompiler(new TailPress\Framework\Assets\ViteCompiler, fn($compiler) => $compiler
                ->registerAsset('resources/css/app.css')
                ->registerAsset('resources/js/app.js')
                ->editorStyleFile('resources/css/editor-style.css')
            )
            ->enqueueAssets()
        )
        ->features(fn($manager) => $manager->add(TailPress\Framework\Features\MenuOptions::class))
        ->menus(fn($manager) => $manager->add('primary', __( 'Primary Menu', 'tailpress')))
        ->themeSupport(fn($manager) => $manager->add([
            'title-tag',
            'custom-logo',
            'post-thumbnails',
            'align-wide',
            'wp-block-styles',
            'responsive-embeds',
            'html5' => [
                'search-form',
                'comment-form',
                'comment-list',
                'gallery',
                'caption',
            ]
        ]));
}

tailpress();

add_action('wp_head', function (): void {
    $font = 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2';
    $vite = new TailPress\Framework\Assets\ViteCompiler();

    if ($vite->isDevServerRunning()) {
        $url = $vite->serverUrl . '/' . $font;
    } else {
        $manifestPath = get_theme_file_path('dist/.vite/manifest.json');
        $manifest = is_readable($manifestPath) ? json_decode(file_get_contents($manifestPath), true) : null;
        $file = $manifest[$font]['file'] ?? null;

        if (! is_string($file) || $file === '') {
            error_log('A11yEngine: Could not find the Inter font in the Vite manifest.');
            return;
        }

        $url = get_theme_file_uri('dist/' . $file);
    }

    printf('<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url($url));
}, 1);

TailPress\Assets\ScriptModules::register();
TailPress\Blocks\BlockRegistry::registerCategory();
TailPress\Blocks\BlockRegistry::register();
TailPress\Login\LoginPage::register();
TailPress\Media\SvgSupport::register();
