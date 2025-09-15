export interface FaceRecognitionResult {
  success: boolean;
  userId?: string;
  confidence?: number;
  message?: string;
}

class FaceRecognitionService {
  private apiKey: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = process.env.FACE_RECOGNITION_API_KEY || process.env.FACE_API_KEY || '';
    this.apiUrl = process.env.FACE_RECOGNITION_API_URL || 'https://api.face-recognition.example.com';
  }

  async authenticate(imageData: string): Promise<FaceRecognitionResult> {
    try {
      if (!this.apiKey) {
        console.warn('Face recognition API key not configured');
        // For development, return a mock successful result
        return {
          success: true,
          userId: 'demo-user-id',
          confidence: 0.95,
          message: 'Face recognized (demo mode)'
        };
      }

      // TODO: Replace with actual face recognition API call
      const response = await fetch(`${this.apiUrl}/recognize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          image: imageData,
          threshold: 0.8
        })
      });

      if (!response.ok) {
        throw new Error(`Face recognition API error: ${response.statusText}`);
      }

      const result = await response.json();
      
      return {
        success: result.success,
        userId: result.userId,
        confidence: result.confidence,
        message: result.message
      };
    } catch (error) {
      console.error('Face recognition service error:', error);
      return {
        success: false,
        message: 'Face recognition service unavailable'
      };
    }
  }

  async registerFace(userId: string, imageData: string): Promise<{ success: boolean; message: string }> {
    try {
      if (!this.apiKey) {
        return {
          success: false,
          message: 'Face recognition API key not configured'
        };
      }

      const response = await fetch(`${this.apiUrl}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          userId,
          image: imageData
        })
      });

      if (!response.ok) {
        throw new Error(`Face registration API error: ${response.statusText}`);
      }

      const result = await response.json();
      
      return {
        success: result.success,
        message: result.message
      };
    } catch (error) {
      console.error('Face registration error:', error);
      return {
        success: false,
        message: 'Face registration failed'
      };
    }
  }
}

export const faceRecognitionService = new FaceRecognitionService();
