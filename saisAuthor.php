<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $conn = mysqli_connect("localhost", "root", "", "librery_personnel");
    $id_author = $_POST["id_author"];
    $nom = $_POST["nom"];
    $prenom = $_POST["prenom"];
    // moddifier  author details in the database
    $sql = "INSERT INTO authors (id_author,nom, prenom) VALUES ('$id_author','$nom', '$prenom')";
    if ($conn->query($sql) === TRUE) {
        exit();
    }
}

?>