<?php

namespace TailPress\Media;

use enshrined\svgSanitize\Sanitizer;

class SvgSupport
{
    public static function register(): void
    {
        add_filter('upload_mimes',                  [self::class, 'allowMime']);
        add_filter('wp_check_filetype_and_ext',     [self::class, 'fixFiletypeCheck'], 10, 5);
        add_filter('wp_handle_upload_prefilter',    [self::class, 'sanitizeUpload']);
        add_filter('wp_prepare_attachment_for_js',  [self::class, 'prepareForJs'], 10, 3);
        add_action('admin_head',                    [self::class, 'adminThumbnailCss']);
    }

    public static function allowMime(array $mimes): array
    {
        $mimes['svg']  = 'image/svg+xml';
        $mimes['svgz'] = 'image/svg+xml';

        return $mimes;
    }

    public static function fixFiletypeCheck(array $data, string $file, string $filename, ?array $mimes, ?string $real_mime): array
    {
        if (empty($data['ext']) && empty($data['type'])) {
            $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));

            if ($ext === 'svg' || $ext === 'svgz') {
                $data['ext']  = $ext;
                $data['type'] = 'image/svg+xml';
            }
        }

        return $data;
    }

    public static function sanitizeUpload(array $file): array
    {
        if ($file['type'] !== 'image/svg+xml') {
            return $file;
        }

        $sanitizer = new Sanitizer();
        $sanitizer->removeRemoteReferences(true);

        $dirty  = file_get_contents($file['tmp_name']);
        $clean  = $sanitizer->sanitize($dirty);

        if ($clean === false) {
            $file['error'] = __('This SVG file could not be sanitized and was rejected.', 'a11yengine');
            return $file;
        }

        file_put_contents($file['tmp_name'], $clean);

        return $file;
    }

    public static function prepareForJs(array $response, \WP_Post $attachment, array|false $meta): array
    {
        if ($response['mime'] !== 'image/svg+xml') {
            return $response;
        }

        if (empty($response['sizes'])) {
            $src = wp_get_attachment_url($attachment->ID);

            $response['sizes'] = [
                'full' => [
                    'url'         => $src,
                    'width'       => 0,
                    'height'      => 0,
                    'orientation' => 'landscape',
                ],
            ];
        }

        return $response;
    }

    public static function adminThumbnailCss(): void
    {
        echo '<style>
            .attachment-info .thumbnail img[src$=".svg"],
            #media-items img[src$=".svg"] {
                width: 100%;
                height: auto;
            }
        </style>';
    }
}
