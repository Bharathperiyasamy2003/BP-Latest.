import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

type PasswordInputProps = {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
};

const PasswordInput = ({ placeholder = "Enter Password", value, onChangeText }: PasswordInputProps) => {
  const [secureText, setSecureText] = useState(true);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        secureTextEntry={secureText}
        value={value}
        onChangeText={onChangeText}
        keyboardType="numeric"
      />
      <TouchableOpacity onPress={() => setSecureText(!secureText)}>
        <Icon name={secureText ? "visibility-off" : "visibility"} size={24} color="gray" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000000ff",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 10,
    marginHorizontal: 10,
  },
  input: {
    flex: 1,
    paddingRight: 10,
    paddingVertical: 10,
  },
});

export default PasswordInput;
