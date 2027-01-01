set -x; mkdir -p aus; P=de.skyler.jarvis
adb root; sleep 5; adb wait-for-device
adb install -r -g $(find app/build/outputs/apk/privat/release -name '*.apk' | head -1)
(adb logcat -v brief TESTR:I AndroidRuntime:E *:S > aus/log.txt &)
adb shell am start -n $P/.MainActivity; sleep 95; exit 0
