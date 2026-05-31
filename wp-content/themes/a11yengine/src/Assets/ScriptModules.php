<?php

namespace TailPress\Assets;

class ScriptModules
{
    public static function register(): void
    {
        add_filter('script_loader_tag', [self::class, 'addModuleType'], 10, 2);
    }

    public static function addModuleType(string $tag, string $handle): string
    {
        if (str_starts_with($handle, 'tailpress-')) {
            $tag = str_replace('<script ', '<script type="module" ', $tag);
        }

        return $tag;
    }
}
