import React, { useState } from 'react';
import { View, Button, Image, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function UploadScreen() {
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      base64: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const uploadImage = async () => {
    setUploading(true);
    try {
      const base64Data = image.base64;
      const mimeType = image.mimeType || 'image/jpeg';

      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const realBlob = new Blob([byteArray], { type: mimeType });

      const extension = mimeType.split('/')[1];
      const formData = new FormData();
      formData.append('photo', realBlob, `image.${extension}`);

      const response = await fetch('http://localhost:3000/upload', {
        method: 'POST',
        body: formData,
      });

      const resJson = await response.json();
      console.log("Успех!", resJson);
    } catch (error) {
      console.error("Ошибка при конвертации или отправке:", error);
    } finally {
      setUploading(false);
    }
  };


  return (
    <View style={styles.container}>
      {image && <Image source={{ uri: image.uri }} style={styles.preview} />}
      
      <View style={styles.buttonContainer}>
        <Button title="Выбрать фото" onPress={pickImage} color="#6200ee" />
        <View style={{ marginVertical: 10 }} />
        {uploading ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : (
          <Button title="Отправить на сервер" onPress={uploadImage} color="#03dac6" />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  preview: {
    width: 200,
    height: 200,
    marginBottom: 20,
    borderRadius: 10,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
});