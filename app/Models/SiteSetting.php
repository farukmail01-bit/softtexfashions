<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Schema;

class SiteSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
    ];

    public static function all($columns = ['*'])
    {
        if (!Schema::hasTable((new static)->getTable())) {
            return collect();
        }

        return parent::all($columns);
    }

    public const CORPORATE_ADDRESS = "Softtex Fashions Wear Limited\nHouse # 53/55(3A floor), Road # 20.\nNikunja-2, Khilkhet, Dhaka -1229.\nBangladesh.";

    public static function isLegacyUttaraAddress(?string $value): bool
    {
        if (!$value) {
            return false;
        }

        return (bool) preg_match('/uttara|house[\s\-#a-z]*27|road[\s\-#a-z]*7\/c|sector[\s\-#]*9|dhaka[\s\-]*1230/i', $value);
    }

    public static function normalizeAddressValue($value, bool $multiline = true)
    {
        if (!is_string($value)) {
            return $value;
        }

        $phonePattern = '/(?:\+?880?[\s\-]*)?0?1612[\s\-]*844[\s\-]*020/i';

        if (preg_match('/^(?:\+?880?[\s\-]*)?0?1612[\s\-]*844[\s\-]*020$/i', trim($value))) {
            return '+880 1734-364697';
        }

        $value = preg_replace($phonePattern, '+880 1734-364697', $value);
        $value = preg_replace('/(?:\+880\s*){2,}1734-364697/', '+880 1734-364697', $value);

        if (self::isLegacyUttaraAddress($value)) {
            return $multiline
                ? self::CORPORATE_ADDRESS
                : 'Softtex Fashions Wear Limited, House # 53/55(3A floor), Road # 20., Nikunja-2, Khilkhet, Dhaka -1229, Bangladesh.';
        }

        return $value;
    }

    public static function get(string $key, $default = null)
    {
        if (!Schema::hasTable((new static)->getTable())) {
            return $default;
        }

        $setting = static::where('key', $key)->first();
        if (!$setting) {
            return $default;
        }

        $json = json_decode($setting->value, true);
        $resolved = (json_last_error() === JSON_ERROR_NONE) ? $json : $setting->value;

        return self::normalizeAddressValue($resolved);
    }

    public static function set(string $key, $value): static
    {
        if (!Schema::hasTable((new static)->getTable())) {
            return new static;
        }

        $val = is_array($value) ? json_encode($value) : $value;
        return static::updateOrCreate(['key' => $key], ['value' => $val]);
    }

    public static function publicSettings(): array
    {
        if (!Schema::hasTable((new static)->getTable())) {
            return [];
        }

        $settings = static::all()->keyBy('key');

        return $settings
            ->reject(fn ($setting, $key) => preg_match('/(api[_-]?key|secret|token|password|private[_-]?key)/i', (string) $key))
            ->mapWithKeys(function ($setting, $key) {
                $value = json_decode((string) $setting->value, true);
                $resolved = (json_last_error() === JSON_ERROR_NONE) ? $value : $setting->value;
                return [$key => self::normalizeAddressValue($resolved)];
            })
            ->all();
    }
}
