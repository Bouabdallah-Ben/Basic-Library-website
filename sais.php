<?php  
if ($_SERVER['REQUEST_METHOD'] === 'POST'){
  
  $code_book = $_POST['code_book'];
  $eddition_year = $_POST['eddition_year'];
  $title = $_POST['title'];
  $authors = explode(",", $_POST['authors']);
  print_r($authors);
  $conn = mysqli_connect("localhost", "root", "", "librery_personnel");
  $sql = "INSERT INTO books (code_book,title, eddition_year) VALUES ('$code_book','$title', '$eddition_year')";
  
  if ($conn->query($sql) === TRUE) {
    foreach ($authors as $id_author) {
      echo $id_author."<br>";
      $sql = "INSERT INTO relation (code_book, id_author) VALUES ('$code_book', '$id_author')";
      $conn->query($sql);
    }
    return true;
  } else {
    return false;
  }

  mysqli_close($conn);
}

?>