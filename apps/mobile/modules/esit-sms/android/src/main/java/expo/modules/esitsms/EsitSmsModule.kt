package expo.modules.esitsms

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Telephony
import android.telephony.SmsManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class EsitSmsModule : Module() {
  private var gateway: String? = null
  private var registered: Context? = null
  private val number = Regex("""\+90\d{10}""")

  private val receiver = object : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
      if (intent.action != Telephony.Sms.Intents.SMS_RECEIVED_ACTION) return
      val expected = gateway ?: return
      val parts = Telephony.Sms.Intents.getMessagesFromIntent(intent) ?: return
      if (parts.isEmpty() || parts.any { it.originatingAddress != expected }) return
      val body = parts.joinToString("") { it.messageBody.orEmpty() }
      // JS verifies the account-bound Ed25519 signature before creating a card.
      if (body.startsWith("EAI1 ") && body.length <= 2000 && body.contains("\n#")) {
        sendEvent("onCard", mapOf("body" to body))
      }
    }
  }

  @Synchronized
  private fun unlisten() {
    registered?.unregisterReceiver(receiver)
    registered = null
  }

  @Synchronized
  private fun listen(): Boolean {
    val context = appContext.reactContext ?: return false
    if (!BuildConfig.PILOT || gateway == null ||
      context.checkSelfPermission(Manifest.permission.RECEIVE_SMS) != PackageManager.PERMISSION_GRANTED) return false
    if (registered != null) return true
    val filter = IntentFilter(Telephony.Sms.Intents.SMS_RECEIVED_ACTION)
    if (Build.VERSION.SDK_INT >= 33) {
      context.registerReceiver(receiver, filter, Manifest.permission.BROADCAST_SMS, null, Context.RECEIVER_EXPORTED)
    } else {
      context.registerReceiver(receiver, filter, Manifest.permission.BROADCAST_SMS, null)
    }
    registered = context
    return true
  }

  override fun definition() = ModuleDefinition {
    Name("EsitSms")
    Events("onCard")
    Constant("pilot") { BuildConfig.PILOT }
    Function("start") { line: String ->
      require(BuildConfig.PILOT && number.matches(line))
      gateway = line
      listen()
    }
    Function("stop") {
      gateway = null
      unlisten()
    }
    OnActivityEntersBackground { unlisten() }
    OnActivityEntersForeground { listen() }
    OnDestroy { unlisten() }
    AsyncFunction("sendApproved") { line: String, text: String ->
      val context = requireNotNull(appContext.reactContext)
      require(BuildConfig.PILOT && line == gateway && registered != null && number.matches(line))
      require(text.startsWith("EAI ") && text.length <= 250)
      require(context.checkSelfPermission(Manifest.permission.SEND_SMS) == PackageManager.PERMISSION_GRANTED)
      @Suppress("DEPRECATION")
      val sms = if (Build.VERSION.SDK_INT >= 31) context.getSystemService(SmsManager::class.java) else SmsManager.getDefault()
      requireNotNull(sms)
      sms.sendMultipartTextMessage(line, null, sms.divideMessage(text), null, null)
    }
  }
}
