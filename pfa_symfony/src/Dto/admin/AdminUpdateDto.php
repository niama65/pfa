<?php

namespace App\Dto\admin;

use App\Dto\user\UtilisateurUpdateDto;

final class AdminUpdateDto
{
    public function __construct(
        public readonly UtilisateurUpdateDto $user
    ) {}
}
