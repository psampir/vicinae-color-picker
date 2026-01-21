import { Action, ActionPanel, List, showToast, Toast, Clipboard, Icon } from "@vicinae/api";
import { useState, useEffect } from "react";
import { exec } from "child_process";
import { promisify } from "util";
import { tmpdir } from "os";
import { join } from "path";
import { unlink } from "fs/promises";

const execAsync = promisify(exec);

interface ColorEntry {
	hex: string;
	rgb: string;
	timestamp: Date;
}

let imageMagickCommand: string | null = null;

async function detectImageMagickCommand(): Promise<string> {
	if (imageMagickCommand) return imageMagickCommand;

	try {
		await execAsync("which magick");
		imageMagickCommand = "magick";
		return "magick";
	} catch {
		try {
			await execAsync("which convert");
			imageMagickCommand = "convert";
			return "convert";
		} catch {
			throw new Error("ImageMagick not found (neither 'magick' nor 'convert')");
		}
	}
}

async function checkDependencies(): Promise<{ missing: string[] }> {
	const deps = ["grim", "slurp"];
	const missing: string[] = [];

	for (const dep of deps) {
		try {
			await execAsync(`which ${dep}`);
		} catch {
			missing.push(dep);
		}
	}

	try {
		await detectImageMagickCommand();
	} catch {
		missing.push("imagemagick");
	}

	return { missing };
}

export default function PickColor() {
	const [colors, setColors] = useState<ColorEntry[]>([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		checkDependenciesOnMount();
	}, []);

	async function checkDependenciesOnMount() {
		const { missing } = await checkDependencies();
		
		if (missing.length > 0) {
			await showToast({
				style: Toast.Style.Failure,
				title: "Missing Dependencies",
				message: `Please install: ${missing.join(", ")}`,
			});
		}
	}

	async function pickColor() {
		setIsLoading(true);
		const toast = await showToast({
			style: Toast.Style.Animated,
			title: "Pick a color",
			message: "Click on any pixel on your screen",
		});

		try {
			const { missing } = await checkDependencies();
			if (missing.length > 0) {
				throw new Error(`Missing dependencies: ${missing.join(", ")}`);
			}

			const magickCmd = await detectImageMagickCommand();
			const tempFile = join(tmpdir(), `color-pick-${Date.now()}.png`);
			
			const { stdout: coords } = await execAsync("slurp -p -f '%x,%y'");
			const [x, y] = coords.trim().split(",");
			
			await execAsync(`grim -g "${x},${y} 1x1" "${tempFile}"`);
			
			const { stdout: colorOutput } = await execAsync(
				`${magickCmd} "${tempFile}" -format "%[pixel:p{0,0}]" info:`
			);

			const rgbMatch = colorOutput.match(/rgb\((\d+),(\d+),(\d+)\)/);
			if (!rgbMatch) {
				throw new Error("Failed to extract color from image");
			}

			const [, r, g, b] = rgbMatch;
			const hex = `#${Number.parseInt(r).toString(16).padStart(2, "0")}${Number.parseInt(g).toString(16).padStart(2, "0")}${Number.parseInt(b).toString(16).padStart(2, "0")}`.toUpperCase();
			const rgb = `rgb(${r}, ${g}, ${b})`;

			await Clipboard.copy(hex);

			const newColor: ColorEntry = {
				hex,
				rgb,
				timestamp: new Date(),
			};

			setColors([newColor, ...colors.slice(0, 9)]);

			toast.style = Toast.Style.Success;
			toast.title = "Color picked!";
			toast.message = `${hex} copied to clipboard`;

			await unlink(tempFile);
		} catch (error) {
			toast.style = Toast.Style.Failure;
			toast.title = "Failed to pick color";
			toast.message = error instanceof Error ? error.message : "Unknown error";
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<List
			isLoading={isLoading}
			searchBarPlaceholder="Pick a color from your screen..."
		>
			<List.Item
				title="🎨 Pick Color from Screen"
				subtitle="Click anywhere on your screen to pick a color"
				actions={
					<ActionPanel>
						<Action
							title="Pick Color"
							onAction={pickColor}
						/>
					</ActionPanel>
				}
			/>

			{colors.length > 0 && (
				<List.Section title="Color History">
					{colors.map((color, index) => (
						<List.Item
							key={`${color.hex}-${index}`}
							icon={{ source: Icon.CircleFilled, tintColor: color.hex }}
							title={color.hex}
							subtitle={color.rgb}
							accessories={[
								{ text: color.timestamp.toLocaleTimeString() },
							]}
							actions={
								<ActionPanel>
									<Action.CopyToClipboard
										title="Copy Hex"
										content={color.hex}
									/>
									<Action.CopyToClipboard
										title="Copy RGB"
										content={color.rgb}
									/>
									<Action
										title="Pick New Color"
										onAction={pickColor}
									/>
								</ActionPanel>
							}
						/>
					))}
				</List.Section>
			)}
		</List>
	);
}
