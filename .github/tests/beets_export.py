"""Exercise a real library export. Only temporary synthetic database entries are used."""
import csv
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SAMPLE = Path(__file__).resolve().parents[2] / "beets" / "sample.csv"
KEYS = "title,album,isrc,barcode"


def rows(path):
    with path.open(encoding="utf-8", newline="") as stream:
        reader = csv.DictReader(stream)
        if sorted(reader.fieldnames or []) != sorted(KEYS.split(",")):
            raise ValueError("Unexpected export fields")
        return list(reader)


class ExportTest(unittest.TestCase):
    def test_published_recipe(self):
        guide = SAMPLE.with_name("index.html").read_text(encoding="utf-8")
        self.assertIn(f"beet export --library -f csv -i {KEYS} -o catalog.csv", guide)
        self.assertIn('href="sample.csv"', guide)
        self.assertIn('music-catalog-check catalog.csv --format json', guide)
        self.assertIn('music-catalog-toolkit==0.2.1', guide)

    def test_linked_mp3tag_sample(self):
        guide = SAMPLE.with_name("index.html").read_text(encoding="utf-8")
        self.assertIn('href="../mp3tag/"', guide)
        folder = SAMPLE.parents[1] / "mp3tag"
        template = (folder / "catalog.mte").read_text(encoding="utf-8").strip()
        self.assertIn(template, (folder / "index.html").read_text(encoding="utf-8"))
        sample = folder / "sample.csv"
        with sample.open(encoding="utf-8", newline="") as stream:
            header, first, last = csv.reader(stream, delimiter=";", strict=True)
        self.assertEqual(header, KEYS.split(","))
        self.assertEqual(first[0].splitlines(), ["Luz, parte 1", "(acústica)"])
        self.assertEqual(last, ['Mar "ao vivo"', 'Noite; lado A', '', '036000291452'])
        result = subprocess.run(
            ["music-catalog-check", str(sample), "--format", "json"],
            capture_output=True, text=True,
        )
        self.assertEqual(result.returncode, 1, result.stderr)
        self.assertEqual(json.loads(result.stdout), [
            {"severity": "error", "message": 'Mar "ao vivo": missing ISRC'}
        ])

    def test_export(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "config.yaml").write_text("plugins: export\n", encoding="utf-8")
            sample = rows(SAMPLE)
            self.assertEqual(len(sample), 4)
            for count, status, problems in [
                (2, 0, []),
                (3, 0, ["review"]),
                (4, 1, ["error", "review"]),
            ]:
                with self.subTest(tracks=count):
                    library = root / f"demo{count}.db"
                    export = root / f"demo{count}.csv"
                    env = {**os.environ, "BEETSDIR": tmp}
                    subprocess.run(
                        [sys.executable, "-c", CREATE_LIBRARY, str(library)],
                        input=json.dumps(sample[:count]), cwd=tmp, env=env,
                        check=True, text=True,
                    )
                    subprocess.run(
                        ["beet", "-l", str(library), "export", "--library",
                         "-f", "csv", "-i", KEYS, "-o", str(export)],
                        cwd=tmp, env=env, check=True,
                    )
                    self.assertCountEqual(rows(export), sample[:count])
                    for path in ([export, SAMPLE] if count == 4 else [export]):
                        result = subprocess.run(
                            ["music-catalog-check", str(path), "--format", "json"],
                            cwd=tmp, capture_output=True, text=True,
                        )
                        self.assertEqual(result.returncode, status, result.stderr)
                        report = json.loads(result.stdout)
                        self.assertEqual([row["severity"] for row in report], problems)
                        if count > 2:
                            self.assertIn("ZZAAA2600001", report[-1]["message"])
                        if count == 4:
                            self.assertIn("036000291452", report[0]["message"])


CREATE_LIBRARY = """
import json, sys
from pathlib import Path
from beets.library import Item, Library
lib = Library(Path(sys.argv[1]), directory=Path.cwd())
for i, fields in enumerate(json.load(sys.stdin)):
    lib.add(Item(path=bytes(Path.cwd() / f"track-{i}.flac"), **fields))
"""

if __name__ == "__main__":
    unittest.main(verbosity=2)
