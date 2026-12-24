<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const MULTILINE_ADDRESS = "Softtex Fashions Wear Limited\nHouse # 53/55(3A floor), Road # 20.\nNikunja-2, Khilkhet, Dhaka -1229.\nBangladesh.";
    private const INLINE_ADDRESS = 'Softtex Fashions Wear Limited, House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229, Bangladesh.';

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::hasTable('site_settings')) {
            foreach (['contact_address', 'corporate_address'] as $key) {
                $exists = DB::table('site_settings')->where('key', $key)->exists();
                if ($exists) {
                    DB::table('site_settings')
                        ->where('key', $key)
                        ->update([
                            'value' => self::MULTILINE_ADDRESS,
                            'updated_at' => now(),
                        ]);
                } else {
                    DB::table('site_settings')->insert([
                        'key' => $key,
                        'value' => self::MULTILINE_ADDRESS,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }

        if (Schema::hasTable('pages')) {
            $contactPage = DB::table('pages')->where('slug', 'contact')->first();
            if ($contactPage) {
                $sections = json_decode((string) ($contactPage->sections_data ?? '{}'), true);
                if (!is_array($sections)) {
                    $sections = [];
                }
                $sections['office_address'] = self::MULTILINE_ADDRESS;
                $sections['permanent_address'] = self::MULTILINE_ADDRESS;

                DB::table('pages')
                    ->where('id', $contactPage->id)
                    ->update([
                        'content' => 'Office: ' . self::INLINE_ADDRESS . ' Phone: +880 1904 464294, Tel: +880 1612 844020. Email: info@softtexfashions.com',
                        'meta_description' => 'Get in touch with Softtex Fashions Wear Limited. Head office: House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229., Bangladesh. Phone: +880 1904 464294, Tel: +880 1612 844020. Email: info@softtexfashions.com',
                        'sections_data' => json_encode($sections, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                        'updated_at' => now(),
                    ]);
            }

            // Also clean any other CMS page row that still mentions the legacy Uttara address
            $pages = DB::table('pages')->get();
            foreach ($pages as $page) {
                $pattern = '/House(?:\s*No)?[-\s#]*27,?\s*Road(?:\s*No)?[-\s#]*7\/C,?\s*Sector[-\s#]*9,?\s*Uttara(?:\s*Model\s*Town)?,?\s*Dhaka[-\s]*1230,?\s*Bangladesh\.?/i';
                $updated = [];

                if (is_string($page->content) && preg_match($pattern, $page->content)) {
                    $updated['content'] = preg_replace($pattern, self::INLINE_ADDRESS, $page->content);
                }
                if (is_string($page->meta_description) && preg_match($pattern, $page->meta_description)) {
                    $updated['meta_description'] = preg_replace($pattern, self::INLINE_ADDRESS, $page->meta_description);
                }
                if (is_string($page->sections_data) && preg_match($pattern, $page->sections_data)) {
                    $decoded = json_decode($page->sections_data, true);
                    if (is_array($decoded)) {
                        array_walk_recursive($decoded, function (&$val) use ($pattern) {
                            if (is_string($val) && preg_match($pattern, $val)) {
                                $val = self::MULTILINE_ADDRESS;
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
