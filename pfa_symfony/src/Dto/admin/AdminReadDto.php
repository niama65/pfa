<?php

namespace App\Dto\admin;

use App\Dto\user\UtilisateurReadDto;

final class AdminReadDto
{
    public function __construct(
        public readonly UtilisateurReadDto $user
    ) {}
}
