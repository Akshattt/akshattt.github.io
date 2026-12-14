from pathlib import Path
import open3d as o3d
import numpy as np

# Original reconstruction directory.
SOURCE = Path(
    r"C:\Users\Mettle\Documents\PythonProjects\CableTerminationAI"
)

# Portfolio directory and local output location.
ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "local_media" / "models"
OUTPUT.mkdir(parents=True, exist_ok=True)

# Source path, geometry type, output filename, geometry limit.
MODELS = [
    (
        "data/dense/fused.ply",
        "pointcloud",
        "colmap-dense.ply",
        300_000,
    ),
    (
        "CableEnd_Reconstruction/colmap/dense/fused.ply",
        "pointcloud",
        "colmap-high-density.ply",
        500_000,
    ),
    (
        "data/reconstruction/global_optimized/merged_point_cloud_optimized.ply",
        "pointcloud",
        "vggt-optimized.ply",
        250_000,
    ),
    (
        "data/reconstruction/global_optimized/merged_point_cloud_optimized_v3.ply",
        "pointcloud",
        "vggt-optimized-v3.ply",
        250_000,
    ),
    (
        "data/reconstruction/mast3r_test50.ply",
        "pointcloud",
        "mast3r-slam.ply",
        250_000,
    ),
    (
        "data/mesh/heat_shrink_poisson.ply",
        "mesh",
        "poisson-mesh.ply",
        150_000,
    ),
    (
        "data/mesh/heat_shrink_cleaned.ply",
        "mesh",
        "cleaned-mesh.ply",
        100_000,
    ),
]


def process_pointcloud(source, destination, max_points):
    """Reduce point count while preserving original RGB colors."""

    print("Loading point cloud...", flush=True)

    cloud = o3d.io.read_point_cloud(str(source))
    cloud.remove_non_finite_points()

    if cloud.is_empty():
        raise ValueError("Point cloud is empty.")

    original_count = len(cloud.points)

    # Reproducible random sampling without replacement.
    if original_count > max_points:
        rng = np.random.default_rng(42)
        indices = rng.choice(
            original_count,
            size=max_points,
            replace=False,
        )
        cloud = cloud.select_by_index(indices.tolist())

    # Translate the centroid to the coordinate origin.
    cloud.translate(-cloud.get_center())

    # Remove normals to reduce the exported file size.
    cloud.normals = o3d.utility.Vector3dVector(
        np.empty((0, 3))
    )

    success = o3d.io.write_point_cloud(
        str(destination),
        cloud,
        write_ascii=False,
    )

    if not success:
        raise RuntimeError("Point-cloud export failed.")

    print(f"Original points : {original_count:,}")
    print(f"Exported points : {len(cloud.points):,}")
    print(f"Has RGB colors  : {cloud.has_colors()}")


def process_mesh(source, destination, max_triangles):
    """Reduce mesh complexity using quadric error decimation."""

    print("Loading triangle mesh...", flush=True)

    mesh = o3d.io.read_triangle_mesh(str(source))

    if mesh.is_empty() or not mesh.has_triangles():
        raise ValueError("Valid triangle mesh not found.")

    original_count = len(mesh.triangles)

    # Reduce triangles while minimizing surface distortion.
    if original_count > max_triangles:
        mesh = mesh.simplify_quadric_decimation(
            target_number_of_triangles=max_triangles
        )

    mesh.remove_unreferenced_vertices()
    mesh.translate(-mesh.get_center())
    mesh.compute_vertex_normals()

    success = o3d.io.write_triangle_mesh(
        str(destination),
        mesh,
        write_ascii=False,
        write_vertex_normals=True,
        write_vertex_colors=True,
    )

    if not success:
        raise RuntimeError("Mesh export failed.")

    print(f"Original triangles : {original_count:,}")
    print(f"Exported triangles : {len(mesh.triangles):,}")
    print(f"Exported vertices  : {len(mesh.vertices):,}")
    print(f"Has vertex colors  : {mesh.has_vertex_colors()}")


def main():
    total_size = 0
    failures = []

    print("Starting portfolio model optimization.")
    print(f"Source: {SOURCE}")
    print(f"Output: {OUTPUT}")

    for relative_path, kind, filename, limit in MODELS:
        source = SOURCE / relative_path
        destination = OUTPUT / filename

        print("\n" + "=" * 65)
        print(f"Processing: {filename}", flush=True)

        try:
            if not source.is_file():
                raise FileNotFoundError(source)

            original_size = source.stat().st_size

            if kind == "pointcloud":
                process_pointcloud(source, destination, limit)
            else:
                process_mesh(source, destination, limit)

            exported_size = destination.stat().st_size
            total_size += exported_size

            reduction = 100 * (
                1 - exported_size / original_size
            )

            print(f"Original size : {original_size / 2**20:.2f} MiB")
            print(f"Exported size : {exported_size / 2**20:.2f} MiB")
            print(f"Size reduction: {reduction:.2f}%")
            print(f"Saved to      : {destination}")

        except Exception as error:
            failures.append(filename)
            print(f"ERROR: {error}")

    print("\n" + "=" * 65)
    print(f"Total exported size: {total_size / 2**20:.2f} MiB")
    print(f"Failed models: {failures or 'None'}")

    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
