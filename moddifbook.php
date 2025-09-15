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
    $code_book = $_POST["code_book"];
    $title = $_POST["title"];
    $eddition_year = $_POST["eddition_year"];
    $authors = explode(",", $_POST['authors']); 
    $sql = "UPDATE books SET title='$title', eddition_year='$eddition_year' WHERE code_book='$code_book'";
    if ($conn->query($sql) === TRUE) {
        $sql_delete = "DELETE FROM relation WHERE code_book='$code_book'";
        $conn->query($sql_delete);
        foreach ($authors as $id_author) {
            $sql_insert = "INSERT INTO relation (code_book, id_author) VALUES ('$code_book', '$id_author')";
            $conn->query($sql_insert);
        }
        echo "successful update";
        exit();
    }
    mysqli_close($conn); // Close  database 
}

?>
