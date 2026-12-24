<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const NEW_TEL = '+880 1734-364697';

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $pattern = '/(?:\+?880?[\s\-]*)?0?1612[\s\-]*844[\s\-]*020/i';

        if (Schema::hasTable('site_settings')) {
            foreach (['contact_tel', 'company_phone'] as $key) {
                $row = DB::table('site_settings')->where('key', $key)->first();
                if ($row) {
                    if ($key === 'contact_tel' || preg_match($pattern, (string) $row->value)) {
                        DB::table('site_settings')
                            ->where('id', $row->id)
                            ->update([
                                'value' => self::NEW_TEL,
                                'updated_at' => now(),
                            ]);
                    }
                } elseif ($key === 'contact_tel') {
                    DB::table('site_settings')->insert([
                        'key' => 'contact_tel',
                        'value' => self::NEW_TEL,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }

        if (Schema::hasTable('pages')) {
            $dupPattern = '/(?:\+880\s*){2,}1734-364697/';
            $pages = DB::table('pages')->get();
            foreach ($pages as $page) {
                $updated = [];

                if (is_string($page->content) && (preg_match($pattern, $page->content) || preg_match($dupPattern, $page->content))) {
                    $c = preg_replace($pattern, self::NEW_TEL, $page->content);
                    $updated['content'] = preg_replace($dupPattern, self::NEW_TEL, $c);
                }
                if (is_string($page->meta_description) && (preg_match($pattern, $page->meta_description) || preg_match($dupPattern, $page->meta_description))) {
                    $m = preg_replace($pattern, self::NEW_TEL, $page->meta_description);
                    $updated['meta_description'] = preg_replace($dupPattern, self::NEW_TEL, $m);
                }
                if (is_string($page->sections_data) && (preg_match($pattern, $page->sections_data) || preg_match($dupPattern, $page->sections_data))) {
                    $decoded = json_decode($page->sections_data, true);
                    if (is_array($decoded)) {
                        array_walk_recursive($decoded, function (&$val) use ($pattern, $dupPattern) {
                            if (is_string($val)) {
                                if (preg_match($pattern, $val)) {
                                    $val = preg_replace($pattern, self::NEW_TEL, $val);
                                }
                                if (preg_match($dupPattern, $val)) {
                                    $val = preg_replace($dupPattern, self::NEW_TEL, $val);
                                }
                            }
                        });
                        $updated['sections_data'] = json_encode($decoded, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                    }
                }

                if (!empty($updated)) {
                    $updated['updated_at'] = now();
                    DB::table('pages')->where('id', $page->id)->update($updated);
                }
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Forward data update migration
    }
};
