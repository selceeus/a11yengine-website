<?php

namespace TailPress\Login;

class LoginPage
{
    public static function register(): void
    {
        add_action('login_enqueue_scripts', [self::class, 'enqueueStyles']);
        add_filter('login_headerurl',       [self::class, 'headerUrl']);
        add_filter('login_headertext',      [self::class, 'headerText']);
        add_filter('login_message',         [self::class, 'brandingPanel']);
    }

    public static function enqueueStyles(): void
    {
        $vite = new \TailPress\Framework\Assets\ViteCompiler();

        if ($vite->isDevServerRunning()) {
            wp_enqueue_script('vite-client', $vite->serverUrl . '/@vite/client', [], null, false);
            wp_enqueue_style('a11yengine-login', $vite->serverUrl . '/resources/css/login.css', [], null);

            add_filter('script_loader_tag', function (string $tag, string $handle): string {
                return $handle === 'vite-client'
                    ? str_replace('<script ', '<script type="module" ', $tag)
                    : $tag;
            }, 10, 2);

            return;
        }

        $manifestPath = get_theme_file_path('dist/.vite/manifest.json');

        if (! file_exists($manifestPath)) {
            return;
        }

        $manifest = json_decode(file_get_contents($manifestPath), true);
        $key      = 'resources/css/login.css';

        if (empty($manifest[$key]['file'])) {
            return;
        }

        wp_enqueue_style(
            'a11yengine-login',
            get_theme_file_uri('dist/' . $manifest[$key]['file']),
            [],
            null
        );
    }

    public static function headerUrl(): string
    {
        return home_url('/');
    }

    public static function headerText(): string
    {
        return get_bloginfo('name');
    }

    public static function brandingPanel(string $message): string
    {
        $tagline = get_bloginfo('description');

        if (has_custom_logo()) {
            $logo = '<div class="branding-logo">' . get_custom_logo() . '</div>';
        } else {
            $logo = '<span class="branding-site-name">' . esc_html(get_bloginfo('name')) . '</span>';
        }

        $taglineHtml = $tagline
            ? '<p class="branding-tagline">' . esc_html($tagline) . '</p>'
            : '';

        $panel = '<div class="login-branding-panel" aria-hidden="true" style="background-color: #f9fafb;">'
            . '<div class="branding-accent"></div>'
            . $logo
            . '</div>';

        return $panel . $message;
    }
}
