import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "ml-core"))
from zones import ZoneTracker, zone_of  # noqa: E402


class ZoneTest(unittest.TestCase):
    def test_boundaries_and_out_of_frame_points(self):
        self.assertEqual(zone_of(0, 0, 300, 300, 3, 3), (0, 0))
        self.assertEqual(zone_of(100, 99, 300, 300, 3, 3), (0, 1))
        self.assertEqual(zone_of(300, 300, 300, 300, 3, 3), (2, 2))
        self.assertEqual(zone_of(-5, 999, 300, 300, 3, 3), (2, 0))

    def test_on_then_off_after_timeout_then_on_again(self):
        t = ZoneTracker(300, 300, timeout=5)
        self.assertEqual(t.update([(10, 10)], 0), [((0, 0), True)])
        self.assertEqual(t.update([], 5), [])
        self.assertEqual(t.update([], 5.1), [((0, 0), False)])
        self.assertEqual(t.update([(10, 10)], 6), [((0, 0), True)])

    def test_nothing_is_on_before_anyone_is_seen(self):
        self.assertEqual(ZoneTracker(300, 300).update([], 0), [])

    def test_invalid_grids_are_refused(self):
        for args in [(2, 2, 3, 3), (300, 300, 0, 3)]:
            with self.assertRaises(ValueError):
                ZoneTracker(*args)


if __name__ == "__main__":
    unittest.main()
