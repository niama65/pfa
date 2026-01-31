<?php
namespace App\Entity\client;

use Doctrine\ORM\Mapping as ORM;
use App\Entity\user\Utilisateur;

#[ORM\Entity]
class Client extends Utilisateur
{
    #[ORM\Column(length: 20)]
    private string $telephone;

    #[ORM\Column(length: 20)]
    private string $cin;

    #[ORM\Column(nullable: true)]
    private ?string $photoProfil = null;

    // --- Getters et Setters ---

    public function getTelephone(): string
    {
        return $this->telephone;
    }

    public function setTelephone(string $telephone): self
    {
        $this->telephone = $telephone;
        return $this;
    }

    public function getCin(): string
    {
        return $this->cin;
    }

    public function setCin(string $cin): self
    {
        $this->cin = $cin;
        return $this;
    }

    public function getPhotoProfil(): ?string
    {
        return $this->photoProfil;
    }

    public function setPhotoProfil(?string $photoProfil): self
    {
        $this->photoProfil = $photoProfil;
        return $this;
    }
}
