<?php
$servername = "localhost";
$username = "root";
$password = ""; 
$dbname = "librery_personnel";
$conn = mysqli_connect($servername, $username, $password, $dbname);
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
// Function tjiiblnaaa all books with authors
function AllBooks($conn) {
    $sql = "SELECT books.code_book, books.title, books.eddition_year, GROUP_CONCAT(CONCAT(authors.nom , ' ' , authors.prenom) SEPARATOR ' , ') AS authors
            FROM books
            LEFT JOIN relation ON books.code_book = relation.code_book
            LEFT JOIN authors ON relation.id_author = authors.id_author
            GROUP BY books.code_book";
    $result = mysqli_query($conn, $sql);
    $books = [];
    if (mysqli_num_rows($result) > 0) {
        while($row = mysqli_fetch_assoc($result)) {
            $books[] = array(
                'code_book' => $row['code_book'],
                'title' => $row['title'],
                'eddition_year' => $row['eddition_year'],
                'authors' => $row['authors'],
            );
        }
    }
    return $books;
}
// all books
$books = AllBooks($conn);

// liiiste books
if (!empty($books)) {
    echo json_encode($books); 
} else {
    echo "No books found.";
}

mysqli_close($conn); // nbl3oo 
?>