<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MediaAsset extends Model
{
    use HasFactory;

    protected $fillable = [
        'filename',
        'original_name',
        'file_path',
        'file_url',
        'mime_type',
        'file_size',
        'width',
        'height',
        'alt_text',
        'caption',
        'folder',
    ];

    protected $casts = [
        'file_size' => 'integer',
        'width' => 'integer',
        'height' => 'integer',
    ];

    /**
     * Always resolve file_url to a browser-safe path relative to the active request
     * so stale APP_URL=http://localhost or HTTP/HTTPS mismatches never break Media Library images.
     */
    public function getFileUrlAttribute($value): string
    {
        $basePrefix = '';
        try {
            if (app()->bound('request') && !app()->runningInConsole()) {
                $basePrefix = rtrim((string) request()->getBaseUrl(), '/');
            }
        } catch (\Throwable $e) {
            $basePrefix = '';
        }

        $filePath = ltrim((string) ($this->attributes['file_path'] ?? ''), '/');
        if ($filePath !== '') {
            return $basePrefix . '/' . $filePath;
        }

        $raw = trim((string) $value);
        if ($raw === '') {
            return '';
        }

        if (preg_match('#^https?://(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(?::\d+)?(/.*)$#i', $raw, $m)) {
            return $basePrefix . $m[1];
        }

        return $raw;
    }

    /**
     * Get human-readable file size (e.g. 1.2 MB, 340 KB)
     */
    public function getFormattedSizeAttribute(): string
    {
        $bytes = $this->file_size;
        if ($bytes >= 1048576) {
            return number_format($bytes / 1048576, 1) . ' MB';
        } elseif ($bytes >= 1024) {
            return number_format($bytes / 1024, 0) . ' KB';
        }
        return $bytes . ' B';
    }

    /**
     * Get dimensions string (e.g. 1920 × 1080)
     */
    public function getDimensionsAttribute(): string
    {
        if ($this->width && $this->height) {
            return "{$this->width} \u{00D7} {$this->height}";
        }
        return 'N/A';
    }
}
