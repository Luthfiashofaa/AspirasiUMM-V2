PHPUnit tests (backend)
========================

This folder contains PHPUnit feature tests for the API backend.

Quick commands (run from the `api` directory):

Windows PowerShell examples:

Run all tests:
```
.\vendor\bin\phpunit
```

Run a specific test file:
```
.\vendor\bin\phpunit tests/Feature/ComplaintValidationTest.php
```

Generate coverage (requires Xdebug or PCOV enabled):
```
php -d xdebug.mode=coverage .\vendor\bin\phpunit --coverage-text
```

Cross-platform (using PHP directly):

Run tests:
```
php vendor/bin/phpunit
```

With coverage (requires Xdebug):
```
php -d xdebug.mode=coverage vendor/bin/phpunit --coverage-text
```

Notes:
- The PHPUnit config is `phpunit.xml` in this folder.
- If tests need a database, enable the sqlite in-memory config in `phpunit.xml` or configure `.env.testing`.
- To capture the test output as an image on Windows, use Snipping Tool or press `Win+Shift+S`.

Expected quick check (validation test):

```
OK (1 test, 1 assertion)
```
