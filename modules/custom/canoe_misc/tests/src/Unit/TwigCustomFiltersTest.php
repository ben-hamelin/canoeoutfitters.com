<?php

declare(strict_types=1);

use Drupal\canoe_misc\TwigCustomFilters;
use PHPUnit\Framework\TestCase;

require_once __DIR__ . '/../../../src/TwigCustomFilters.php';

final class TwigCustomFiltersTest extends TestCase {

  public function testRemovesHtmlComments(): void {
    $filters = new TwigCustomFilters();
    self::assertSame('<p>Visible</p>', $filters->removeComments('<!-- hidden --><p>Visible</p>'));
  }

  public function testFormatsPhoneNumbers(): void {
    $filters = new TwigCustomFilters();
    self::assertSame('(518) 555-0100', $filters->formatPhone('(518) 555-0100'));
    self::assertSame('+1 (518) 555-0100', $filters->formatPhone('+1 518 555 0100'));
    self::assertSame('555-0100', $filters->formatPhone('5550100'));
  }
}
