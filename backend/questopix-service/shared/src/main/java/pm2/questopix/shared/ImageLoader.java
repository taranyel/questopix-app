package pm2.questopix.shared;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Base64;

@Component
@Slf4j
public class ImageLoader {
    public void saveImage(String encodedImage, String fileName) {
        byte[] decodedImage = decodeImage(encodedImage);
        try {
            Path uploadDir = Paths.get(fileName);
            Files.write(uploadDir, decodedImage);
            log.info("Picture saved: {}", fileName);
        } catch (IOException e) {
            throw new UncheckedIOException("Error saving the image: " + fileName, e);
        }
    }

    public void deleteImage(String imagePath) {
        try {
            Path path = Paths.get(imagePath);
            Files.delete(path);
            log.info("Picture deleted: {}", path);
        } catch (IOException e) {
            throw new UncheckedIOException("Error deleting the image: " + imagePath, e);
        }
    }

    private byte[] decodeImage(String encodedImage) {
        String base64Data = encodedImage.substring(encodedImage.indexOf(",") + 1);
        try {
            return Base64.getDecoder().decode(base64Data);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException(e);
        }
    }

    private byte[] getBytesFromFile(String imagePath) {
        try {
            return Files.readAllBytes(Path.of(imagePath));
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    public String encodeImage(String imagePath) {
        byte[] fileContent = getBytesFromFile(imagePath);
        try {
            return Base64.getEncoder().encodeToString(fileContent);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException(e);
        }
    }
}
