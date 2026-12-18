<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Social login providers catalog
    |--------------------------------------------------------------------------
    |
    | Display metadata for each social login provider. A provider listed here
    | is offered on the login screen ONLY when its credentials are configured
    | in config/services.php (i.e. its 'client_id' is set) — so this catalog
    | can safely list providers you haven't finished wiring up yet.
    |
    | 'driver' is the Socialite driver name. Built-in drivers (google) work out
    | of the box; others (discord) come from the socialiteproviders.com
    | community packages. Your own cross-project SSO can be plugged in as a
    | custom Socialite driver registered via Socialite::extend() in a service
    | provider — add its entry here and it will appear automatically.
    |
    */

    'providers' => [

        'google' => [
            'label' => 'Google',
            'driver' => 'google',
        ],

        'discord' => [
            'label' => 'Discord',
            'driver' => 'discord',
        ],

        // Your future inter-project SSO — uncomment once the custom Socialite
        // driver is registered and the credentials are set in services.php:
        //
        // 'flowdy' => [
        //     'label' => 'Compte Flowdy',
        //     'driver' => 'flowdy',
        // ],

    ],

];
