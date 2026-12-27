"""Zone occupancy, kept free of camera and model code so it can be tested."""


def zone_of(x, y, width, height, rows, cols):
    """The (row, col) holding a point. Points outside the frame go to the edge zone."""
    col = min(max(int(x * cols // width), 0), cols - 1)
    row = min(max(int(y * rows // height), 0), rows - 1)
    return row, col


class ZoneTracker:
    """A zone is ON from the moment someone is seen until `timeout` seconds pass."""

    def __init__(self, width, height, rows=3, cols=3, timeout=5.0):
        if rows < 1 or cols < 1:
            raise ValueError("rows and cols must be at least 1")
        if width < cols or height < rows:
            raise ValueError(f"a {width}x{height} frame is too small for a {rows}x{cols} grid")
        if timeout < 0:
            raise ValueError("timeout cannot be negative")
        self.width, self.height = width, height
        self.rows, self.cols, self.timeout = rows, cols, timeout
        self.last_seen = {}
        self.active = {(r, c): False for r in range(rows) for c in range(cols)}

    def update(self, points, now):
        """Record the points seen at `now` (seconds) and return the zones that changed."""
        for x, y in points:
            self.last_seen[zone_of(x, y, self.width, self.height, self.rows, self.cols)] = now
        changes = []
        for zone, was_active in self.active.items():
            seen = self.last_seen.get(zone)
            is_active = seen is not None and now - seen <= self.timeout
            if is_active != was_active:
                self.active[zone] = is_active
                changes.append((zone, is_active))
        return changes
