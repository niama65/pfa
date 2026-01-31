<?php
namespace App\Entity\user;

use Doctrine\ORM\Mapping as ORM;
use App\Entity\client\Client;
use App\Entity\admin\Administrateur;

#[ORM\Entity]
#[ORM\InheritanceType("JOINED")]
#[ORM\DiscriminatorColumn(name: "type", type: "string")]
#[ORM\DiscriminatorMap(["client" => Client::class, "admin" => Administrateur::class])]
class Utilisateur
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column(type: "integer")]
    private ?int $id = null;

    #[ORM\Column(length: 180)]
    private string $email;

    #[ORM\Column]
    private string $password;

    #[ORM\Column(length: 100)]
    private string $nom;

    #[ORM\Column(length: 100)]
    private string $prenom;

    #[ORM\Column(length: 100)]
    private string $role;

public function getId(): ?int
{
    return $this->id;
}

public function getEmail(): string
{
    return $this->email;
}
public function setEmail(string $email): self
{
    $this->email = $email;
    return $this;
}

public function getNom(): string
{
    return $this->nom;
}
public function setNom(string $nom): self
{
    $this->nom = $nom;
    return $this;
}

public function getPrenom(): string
{
    return $this->prenom;
}
public function setPrenom(string $prenom): self
{
    $this->prenom = $prenom;
    return $this;
}

public function getRole(): string
{
    return $this->role;
}
public function setRole(string $role): self
{
    $this->role = $role;
    return $this;
}

public function getPassword(): string
{
    return $this->password;
}
public function setPassword(string $password): self
{
    $this->password = $password;
    return $this;
}}

