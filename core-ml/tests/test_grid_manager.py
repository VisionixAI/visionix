import contextlib
import io
import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from config import DELAY_SECONDS, GRID_COLS, GRID_ROWS  # noqa: E402
from core.grid_manager import GridManager  # noqa: E402


class GridManagerTest(unittest.TestCase):
    def setUp(self):
        self.grid = GridManager(GRID_COLS * 100, GRID_ROWS * 100)

    def step(self, occupied, now):
        with contextlib.redirect_stdout(io.StringIO()):
            self.grid.update_states(set(occupied), now)
        return self.grid.grid_states[(0, 0)]["appliance"]

    def test_on_and_off_after_the_delay(self):
        self.assertEqual(self.step([(0, 0)], 0), "PENDING_ON")
        self.assertEqual(self.step([(0, 0)], DELAY_SECONDS + 1), "ON")
        self.assertEqual(self.step([], DELAY_SECONDS + 2), "PENDING_OFF")
        self.assertEqual(self.step([], 2 * DELAY_SECONDS + 3), "OFF")

    def test_re_entry_cancels_the_off_timer(self):
        self.step([(0, 0)], 0)
        self.step([(0, 0)], DELAY_SECONDS + 1)
        self.step([], DELAY_SECONDS + 2)
        self.assertEqual(self.step([(0, 0)], DELAY_SECONDS + 3), "ON")

    def test_leaving_early_cancels_the_on_timer(self):
        self.step([(0, 0)], 0)
        self.assertEqual(self.step([], 1), "OFF")

    def test_several_people_and_edges(self):
        self.step([(0, 0), (1, 1)], 0)
        self.assertEqual(self.grid.grid_states[(1, 1)]["appliance"], "PENDING_ON")
        self.assertEqual(self.grid.get_grid_cell(-1, 10**6), (GRID_ROWS - 1, 0))

    def test_tiny_frames_are_refused(self):
        with self.assertRaises(ValueError):
            GridManager(GRID_COLS - 1, 100)


if __name__ == "__main__":
    unittest.main()
