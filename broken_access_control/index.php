<?php
// Simple vulnerable profile viewer
$flag = 'FLAG{ACCESS_CONTROL_IS_IMPORTANT}';
$id = isset($_GET['id']) ? intval($_GET['id']) : 1001;
$profiles = [
  1001 => ['name'=>'employee1', 'role'=>'employee', 'salary'=>'$40,000'],
  2 => ['name'=>'employee2', 'role'=>'employee', 'salary'=>'$41,000'],
  1 => ['name'=>'manager', 'role'=>'manager', 'salary'=>'$120,000', 'flag'=>$flag]
];
$profile = isset($profiles[$id]) ? $profiles[$id] : null;
?>
<html><body>
<h2>Profile Viewer</h2>
<form method="GET">
User id: <input name="id" value="<?php echo htmlspecialchars($id); ?>" />
<input type="submit" value="View" />
</form>
<?php if ($profile): ?>
  <p>Name: <?php echo $profile['name']; ?></p>
  <p>Role: <?php echo $profile['role']; ?></p>
  <p>Salary: <?php echo $profile['salary']; ?></p>
  <?php if (isset($profile['flag'])): ?>
    <pre>FLAG: <?php echo $profile['flag']; ?></pre>
  <?php endif; ?>
<?php else: ?>
  <p>No profile found.</p>
<?php endif; ?>
</body></html>
