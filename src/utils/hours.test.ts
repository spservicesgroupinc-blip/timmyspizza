import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateKitchenStatus } from './hours';

test('evaluateKitchenStatus reports open during Friday lunch and closing soon near 9 PM', () => {
  const friLunch = evaluateKitchenStatus(5, 12.5);
  assert.equal(friLunch.isOpen, true);
  assert.equal(friLunch.headline, 'Open Now');

  const friLate = evaluateKitchenStatus(5, 20.5);
  assert.equal(friLate.isOpen, true);
  assert.equal(friLate.headline, 'Closing Soon');
});

test('evaluateKitchenStatus reports opens today before Thursday 4 PM', () => {
  const thuMorning = evaluateKitchenStatus(4, 11.0);
  assert.equal(thuMorning.isOpen, false);
  assert.equal(thuMorning.headline, 'Opens Today at 4:00 PM');
});

test('evaluateKitchenStatus points Monday/Wednesday closed days to Thursday 4 PM', () => {
  const wedAfternoon = evaluateKitchenStatus(3, 15.0);
  assert.equal(wedAfternoon.isOpen, false);
  assert.equal(wedAfternoon.headline, 'Closed · Opens Tomorrow at 4:00 PM');

  const monNoon = evaluateKitchenStatus(1, 12.0);
  assert.equal(monNoon.isOpen, false);
  assert.equal(monNoon.headline, 'Closed · Opens Thursday at 4:00 PM');
});

test('evaluateKitchenStatus handles Sunday 8 PM closing cleanly', () => {
  const sunEvening = evaluateKitchenStatus(0, 20.25);
  assert.equal(sunEvening.isOpen, false);
  assert.equal(sunEvening.headline, 'Closed · Opens Thursday at 4:00 PM');
});
