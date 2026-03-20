{
  description: "A high-performance, modular website redesign using Qwik, Mitosis, Bazel, and Nix.";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            bazel
            just
            nodejs_20
            poetry
            python312
            # Add other tools as needed
          ];

          shellHook = ''
            echo "Entering the development environment..."
            echo "Bazel: $(bazel --version)"
            echo "Node: $(node --version)"
            echo "Just: $(just --version)"
          '';
        };
      }
    );
}
