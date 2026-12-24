<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('media_assets')) {
            $assets = DB::table('media_assets')->get();
            foreach ($assets as $asset) {
                $relPath = ltrim((string) ($asset->file_path ?? ''), '/');
                if ($relPath === '') {
                    continue;
                }

                $cleanUrl = '/' . $relPath;
                if ((string) $asset->file_url !== $cleanUrl) {
                    DB::table('media_assets')
                        ->where('id', $asset->id)
                        ->update([
                            'file_url' => $cleanUrl,
                            'updated_at' => now(),
                        ]);
                }
            }
        }

        if (Schema::hasTable('galleries')) {
            $galleries = DB::table('galleries')->get();
            foreach ($galleries as $gallery) {
                $raw = trim((string) ($gallery->image_url ?? ''));
                if ($raw === '') {
                    continue;
                }

                if (preg_match('#^https?://(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(?::\d+)?/(.*)$#i', $raw, $m)) {
                    DB::table('galleries')
                        ->where('id', $gallery->id)
                        ->update([
                            'image_url' => ltrim($m[1], '/'),
                            'updated_at' => now(),
                        ]);
                }
            }
        }
    }

    public function down(): void
    {
        // Forward cleanup migration
    }
};
