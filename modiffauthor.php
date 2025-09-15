<?php
$servername = "localhost";
$username = "root";
$password = ""; 
$dbname = "librery_personnel";
$conn = mysqli_connect($servername, $username, $password, $dbname);
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
if ($_SERVER["REQUEST_METHOD"] == "POST") { 
    $id_author = $_POST["id_author"];
    $nom = $_POST["nom"];
    $prenom = $_POST["prenom"];
    $sql = "UPDATE authors SET nom='$nom', prenom='$prenom' WHERE id_author='$id_author'";
    if ($conn->query($sql) === TRUE) {
        echo "successful update";
        exit();
    }
    mysqli_close($conn); // Close  database 
}


?>