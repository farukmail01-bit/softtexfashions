<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'title',
        'subtitle',
        'hero_title',
        'hero_image',
        'content',
        'sections_data',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'status',
    ];

    protected $casts = [
        'sections_data' => 'array',
    ];

    protected static function booted(): void
    {
        static::retrieved(function (Page $page) {
            $phonePattern = '/(?:\+?880?[\s\-]*)?0?1612[\s\-]*844[\s\-]*020/i';
            $dupPrefixPattern = '/(?:\+880\s*){2,}1734-364697/';

            if (is_string($page->content)) {
                $content = $page->content;
                if (SiteSetting::isLegacyUttaraAddress($content)) {
                    $content = preg_replace(
                        '/House(?:\s*No)?[-\s#]*27,?\s*Road(?:\s*No)?[-\s#]*7\/C,?\s*Sector[-\s#]*9,?\s*Uttara(?:\s*Model\s*Town)?,?\s*Dhaka[-\s]*1230,?\s*Bangladesh\.?/i',
                        'Softtex Fashions Wear Limited, House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229, Bangladesh.',
                        $content
                    );
                }
                if (preg_match($phonePattern, $content)) {
                    $content = preg_replace($phonePattern, '+880 1734-364697', $content);
                }
                $content = preg_replace($dupPrefixPattern, '+880 1734-364697', $content);
                if ($content !== $page->content) {
                    $page->setAttribute('content', $content);
                }
            }

            if (is_string($page->meta_description)) {
                $meta = $page->meta_description;
                if (SiteSetting::isLegacyUttaraAddress($meta)) {
                    $meta = preg_replace(
                        '/House(?:\s*No)?[-\s#]*27,?\s*Road(?:\s*No)?[-\s#]*7\/C,?\s*Sector[-\s#]*9,?\s*Uttara(?:\s*Model\s*Town)?,?\s*Dhaka[-\s]*1230,?\s*Bangladesh\.?/i',
                        'Softtex Fashions Wear Limited, House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229, Bangladesh.',
                        $meta
                    );
                }
                if (preg_match($phonePattern, $meta)) {
                    $meta = preg_replace($phonePattern, '+880 1734-364697', $meta);
                }
                $meta = preg_replace($dupPrefixPattern, '+880 1734-364697', $meta);
                if ($meta !== $page->meta_description) {
                    $page->setAttribute('meta_description', $meta);
                }
            }

            $sections = $page->sections_data;
            if (is_array($sections)) {
                $changed = false;
                array_walk_recursive($sections, function (&$val) use (&$changed, $phonePattern, $dupPrefixPattern) {
                    if (!is_string($val)) {
                        return;
                    }
                    if (SiteSetting::isLegacyUttaraAddress($val)) {
                        $val = SiteSetting::CORPORATE_ADDRESS;
                        $changed = true;
                    }
                    if (preg_match($phonePattern, $val)) {
                        $val = preg_replace($phonePattern, '+880 1734-364697', $val);
                        $changed = true;
                    }
                    if (preg_match($dupPrefixPattern, $val)) {
                        $val = preg_replace($dupPrefixPattern, '+880 1734-364697', $val);
                        $changed = true;
                    }
                });
                if ($changed) {
                    $page->setAttribute('sections_data', $sections);
                }
            }
        });
    }
}
