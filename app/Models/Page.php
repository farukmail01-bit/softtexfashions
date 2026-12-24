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
            if (is_string($page->content) && SiteSetting::isLegacyUttaraAddress($page->content)) {
                $page->setAttribute(
                    'content',
                    preg_replace(
                        '/House(?:\s*No)?[-\s#]*27,?\s*Road(?:\s*No)?[-\s#]*7\/C,?\s*Sector[-\s#]*9,?\s*Uttara(?:\s*Model\s*Town)?,?\s*Dhaka[-\s]*1230,?\s*Bangladesh\.?/i',
                        'Softtex Fashions Wear Limited, House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229, Bangladesh.',
                        $page->content
                    )
                );
            }

            if (is_string($page->meta_description) && SiteSetting::isLegacyUttaraAddress($page->meta_description)) {
                $page->setAttribute(
                    'meta_description',
                    preg_replace(
                        '/House(?:\s*No)?[-\s#]*27,?\s*Road(?:\s*No)?[-\s#]*7\/C,?\s*Sector[-\s#]*9,?\s*Uttara(?:\s*Model\s*Town)?,?\s*Dhaka[-\s]*1230,?\s*Bangladesh\.?/i',
                        'Softtex Fashions Wear Limited, House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229, Bangladesh.',
                        $page->meta_description
                    )
                );
            }

            $sections = $page->sections_data;
            if (is_array($sections)) {
                $changed = false;
                array_walk_recursive($sections, function (&$val) use (&$changed) {
                    if (is_string($val) && SiteSetting::isLegacyUttaraAddress($val)) {
                        $val = SiteSetting::CORPORATE_ADDRESS;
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
